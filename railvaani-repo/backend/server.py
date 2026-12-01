#!/usr/bin/env python3
"""
RailVaani Backend Server
- Serves the voice-first mobile web app from ./public
- Provides REST APIs for passwordless voice-PIN auth (SHA-256 salted),
  village-name duplicate tiebreaker, cached station list, and idempotent payment booking.
- Zero external pip dependencies so `docker compose up` starts reliably on a fresh clone.
"""
import hashlib
import json
import os
import sqlite3
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PORT = int(os.environ.get("PORT", "8080"))
PIN_SALT = os.environ.get("PIN_SALT", "railvaani-default-salt-change-me")
DB_PATH = os.environ.get("DB_PATH", "data/railvaani.db")
PUBLIC_DIR = Path(__file__).resolve().parent.parent / "public"

CACHED_STATIONS = [
    {"code": "BBK", "name": "Barabanki Jn", "km_from_bbk": 0},
    {"code": "LKO", "name": "Lucknow", "km_from_bbk": 28},
    {"code": "AY", "name": "Ayodhya Dham", "km_from_bbk": 99},
    {"code": "CNB", "name": "Kanpur Central", "km_from_bbk": 98},
    {"code": "GD", "name": "Gonda Jn", "km_from_bbk": 108},
    {"code": "PRYJ", "name": "Prayagraj Jn", "km_from_bbk": 178},
    {"code": "GKP", "name": "Gorakhpur Jn", "km_from_bbk": 242},
    {"code": "BSB", "name": "Varanasi Jn", "km_from_bbk": 254},
    {"code": "DDU", "name": "Pt. DDU Jn", "km_from_bbk": 267},
    {"code": "NDLS", "name": "New Delhi", "km_from_bbk": 418},
    {"code": "PNBE", "name": "Patna Jn", "km_from_bbk": 440},
    {"code": "HWH", "name": "Howrah Jn", "km_from_bbk": 890},
    {"code": "CSMT", "name": "Mumbai CSMT", "km_from_bbk": 1380},
    {"code": "PUNE", "name": "Pune Jn", "km_from_bbk": 1290},
    {"code": "NGP", "name": "Nagpur Jn", "km_from_bbk": 820},
    {"code": "HYB", "name": "Hyderabad Deccan", "km_from_bbk": 1260},
    {"code": "BZA", "name": "Vijayawada Jn", "km_from_bbk": 1410},
    {"code": "MAS", "name": "Chennai Central", "km_from_bbk": 1890},
    {"code": "MDU", "name": "Madurai Jn", "km_from_bbk": 2210},
    {"code": "SBC", "name": "KSR Bengaluru", "km_from_bbk": 1920},
    {"code": "MYS", "name": "Mysuru Jn", "km_from_bbk": 2050},
]


def hash_pin(name: str, pin: str) -> str:
    raw = f"{PIN_SALT}::{name.strip().lower()}::{pin.strip()}".encode("utf-8")
    return hashlib.sha256(raw).hexdigest()


def init_db():
    db_file = Path(DB_PATH)
    db_file.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            name_lower TEXT NOT NULL,
            pin_hash TEXT NOT NULL,
            village TEXT DEFAULT '',
            payment_token TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            idempotency_key TEXT UNIQUE NOT NULL,
            ticket_no TEXT NOT NULL,
            user_name TEXT NOT NULL,
            from_code TEXT NOT NULL,
            to_code TEXT NOT NULL,
            passengers INTEGER NOT NULL,
            total_fare INTEGER NOT NULL,
            status TEXT NOT NULL,
            created_at TEXT NOT NULL
        )
        """
    )
    # Seed demo returning user Ramesh / 1234 / Deva for instant tiebreaker testing
    cur.execute("SELECT COUNT(*) FROM users WHERE name_lower = 'ramesh'")
    if cur.fetchone()[0] == 0:
        cur.execute(
            "INSERT INTO users (name, name_lower, pin_hash, village, payment_token, created_at) VALUES (?, ?, ?, ?, ?, ?)",
            ("Ramesh", "ramesh", hash_pin("Ramesh", "1234"), "Deva", "UPI-TOK-****7291", datetime.now(timezone.utc).isoformat()),
        )
    conn.commit()
    conn.close()


class RailVaaniHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC_DIR), **kwargs)

    def _send_json(self, code: int, payload: dict):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self) -> dict:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_GET(self):
        if self.path == "/api/health":
            self._send_json(200, {
                "status": "ok",
                "service": "railvaani",
                "cached_stations": len(CACHED_STATIONS),
                "audio_codec": os.environ.get("AUDIO_CODEC", "opus-8kbps"),
            })
            return
        if self.path == "/api/stations":
            self._send_json(200, {"stations": CACHED_STATIONS})
            return
        return super().do_GET()

    def do_POST(self):
        try:
            data = self._read_json()
        except Exception:
            self._send_json(400, {"error": "Invalid JSON body"})
            return

        if self.path == "/api/auth/signup":
            name = (data.get("name") or "").strip()
            pin = (data.get("pin") or "").strip()
            village = (data.get("village") or "").strip()
            if not name or len(pin) != 4 or not pin.isdigit():
                self._send_json(400, {"error": "Name and 4-digit PIN are required"})
                return

            p_hash = hash_pin(name, pin)
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("SELECT id, village FROM users WHERE name_lower = ? AND pin_hash = ?", (name.lower(), p_hash))
            existing = cur.fetchall()
            if existing and not village:
                conn.close()
                self._send_json(409, {"needs_village": True, "message": "Duplicate name and PIN. Village name required."})
                return

            token = f"UPI-TOK-****{abs(hash(name + pin)) % 9000 + 1000}"
            cur.execute(
                "INSERT INTO users (name, name_lower, pin_hash, village, payment_token, created_at) VALUES (?, ?, ?, ?, ?, ?)",
                (name, name.lower(), p_hash, village, token, datetime.now(timezone.utc).isoformat()),
            )
            conn.commit()
            conn.close()
            self._send_json(201, {"status": "created", "name": name, "village": village, "payment_token": token})
            return

        if self.path == "/api/auth/login":
            name = (data.get("name") or "").strip()
            pin = (data.get("pin") or "").strip()
            if not name or len(pin) != 4:
                self._send_json(400, {"error": "Name and 4-digit PIN are required"})
                return
            p_hash = hash_pin(name, pin)
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("SELECT name, village, payment_token FROM users WHERE name_lower = ? AND pin_hash = ?", (name.lower(), p_hash))
            row = cur.fetchone()
            conn.close()
            if not row:
                self._send_json(401, {"error": "Account not found"})
                return
            self._send_json(200, {"status": "ok", "name": row[0], "village": row[1], "payment_token": row[2]})
            return

        if self.path == "/api/bookings/pay":
            idem_key = (data.get("idempotency_key") or "").strip()
            if not idem_key:
                self._send_json(400, {"error": "idempotency_key is required"})
                return
            conn = sqlite3.connect(DB_PATH)
            cur = conn.cursor()
            cur.execute("SELECT ticket_no, total_fare, status FROM bookings WHERE idempotency_key = ?", (idem_key,))
            existing = cur.fetchone()
            if existing:
                conn.close()
                self._send_json(200, {
                    "status": existing[2],
                    "ticket_no": existing[0],
                    "total_fare": existing[1],
                    "deduplicated": True,
                })
                return

            ticket_no = data.get("ticket_no") or f"UTS{abs(hash(idem_key)) % 90000000 + 10000000}"
            cur.execute(
                """
                INSERT INTO bookings (idempotency_key, ticket_no, user_name, from_code, to_code, passengers, total_fare, status, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    idem_key,
                    ticket_no,
                    data.get("user_name", "Guest"),
                    data.get("from_code", "BBK"),
                    data.get("to_code", "LKO"),
                    int(data.get("passengers", 1)),
                    int(data.get("total_fare", 10)),
                    "CONFIRMED",
                    datetime.now(timezone.utc).isoformat(),
                ),
            )
            conn.commit()
            conn.close()
            self._send_json(201, {"status": "CONFIRMED", "ticket_no": ticket_no, "deduplicated": False})
            return

        self._send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), RailVaaniHandler)
    print(f"RailVaani running on http://0.0.0.0:{PORT}")
    server.serve_forever()
