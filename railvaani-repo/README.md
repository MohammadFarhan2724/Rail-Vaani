# RailVaani (रेलवाणी) — Voice-First Indian Railways Unreserved Ticket App

A simpler, voice-first replacement for the Indian Railways UTS app, built for rural and first-time smartphone users who cannot type station codes, manage passwords, or enter OTPs.

## Problem & Solution
- **Problem:** Millions of daily unreserved (general) rail passengers in India struggle with typing station codes, navigating English menus, and handling passwords/OTPs, forcing them to rely on ATVM operators or long ticket counter queues.
- **Solution:** **RailVaani** lets anyone book a general ticket purely by speaking in **Hindi, English, Marathi, Telugu, Tamil, or Kannada** — with auto-language detection, voice-only 4-digit PIN login (with village-name tiebreaker), offline fuzzy station matching, spoken fare confirmation before payment, and 2G/offline resilience.

## Quick Start (Fresh Clone)
```bash
git clone https://github.com/MohammadFarhan2724/Rail-Vaani.git
cd Rail-Vaani
docker compose up --build
```
Open **http://localhost:8080** in Chrome or Edge.

> **No `.env` file is required to run locally.** All variables have safe defaults so `docker compose up` starts immediately on a fresh clone.

### Run Without Docker (Local Python 3)
```bash
python3 backend/server.py
```
Then open **http://localhost:8080**.

## Environment Variables & API Keys

| Variable | Required? | Default | Description |
| --- | --- | --- | --- |
| `PORT` | No | `8080` | HTTP port exposed by the app container. |
| `DB_PATH` | No | `/app/data/railvaani.db` | SQLite database path for hashed user accounts and idempotent bookings. |
| `PIN_SALT` | Recommended in prod | `railvaani-hackathon-salt-2026` | Secret salt used for SHA-256 hashing of 4-digit voice PINs (PINs are never stored in plain text). |
| `AUDIO_CODEC` | No | `opus-8kbps` | Target low-bitrate audio compression profile for 2G/3G voice uploads. |
| `OFFLINE_CACHE_TTL_HOURS` | No | `168` | Local device cache duration (in hours) for the station directory and voice prompts. |
| `BHASHINI_API_KEY` | Production only | *(empty)* | Optional MeitY Bhashini API key for server-side Indic ASR/TTS (prototype uses browser Web Speech API + offline NLP). |
| `BHASHINI_USER_ID` | Production only | *(empty)* | Optional Bhashini user ID paired with `BHASHINI_API_KEY`. |
| `UPI_MERCHANT_TOKEN` | Production only | *(empty)* | Tokenized UPI / NPCI merchant credential (raw card/UPI PINs are never stored). |
| `UTS_GATEWAY_URL` | Production only | `https://sandbox.uts.indianrail.example/v1` | CRIS / Indian Railways UTS ticketing gateway endpoint for production ticket issuance. |

See `.env.example` for a ready-to-copy template.

## Core Flows Implemented
1. **Passwordless / OTPless Voice Login:**
   - New users speak their name and a 4-digit PIN, confirm the PIN aloud once, and hear the localized reminder (e.g., *"आप अपना पिन याद करके रखिएगा, जब आप टिकट बुक करेंगे तो ये काम आएगा."*).
   - Duplicate `(name, PIN)` pairs automatically trigger a **village-name tiebreaker** (pre-seeded test account: `Ramesh`, PIN `1234`, village `Deva`).
   - PINs are salted & SHA-256 hashed; never read aloud on confirmation screens or spoken summaries.
2. **Multilingual Voice Booking + Offline Fuzzy Matching:**
   - Supports Hindi, English, Marathi, Telugu, Tamil, and Kannada with automatic language detection from speech.
   - Tolerates accents and mispronunciations (e.g., `"Barabnki to Laknau"` -> asks `"Did you mean Lucknow?"`).
3. **Mandatory Spoken Confirmation & Idempotent Low-Network Payment:**
   - Reads stations, passenger count, and fare aloud and requires spoken `"Yes"` before unlocking payment.
   - Simulates `4G`, `2G Weak`, and `Offline Drop` mid-booking: auto-saves progress, speaks *"नेटवर्क कमज़ोर है, कृपया थोड़ा इंतज़ार करें."*, resumes on reconnect, and enforces unique `idempotency_key` in SQLite so retries never double-charge.

## Repository Structure
```text
├── docker-compose.yml     # 1-command fresh-clone startup
├── Dockerfile             # Lightweight Python 3.11-slim image (zero pip deps)
├── .env.example           # Documented environment variables & API keys
├── README.md              # Setup, architecture & env var reference
├── DEMO_VIDEO_SCRIPT.md   # 90-second YouTube walkthrough script
├── backend/
│   └── server.py          # REST API + SQLite (hashed PINs & idempotent payments)
└── public/
    ├── index.html         # Voice-first mobile UI + evaluator simulator
    ├── styles.css         # High-contrast accessible styles & mic pulse animations
    └── app.js             # Multilingual NLP, offline fuzzy matcher, TTS/ASR & 2G resilience
```
