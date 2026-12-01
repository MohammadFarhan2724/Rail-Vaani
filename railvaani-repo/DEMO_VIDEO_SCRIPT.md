# RailVaani — 90-Second YouTube Walkthrough Script

Use OBS, Loom, or Windows Game Bar (`Win + Alt + R`) with **http://localhost:8080** open and sound ON.

1. **[0:00–0:15] Problem & Hook:**
   - Show the RailVaani mobile screen.
   - Say: *"Millions of rural Indian Railways passengers can't type station codes or handle OTPs on UTS. RailVaani lets anyone book a general ticket purely by speaking in their own language."*
2. **[0:15–0:35] Passwordless Login + Village Tiebreaker:**
   - Tap `Duplicate Test: "Ramesh"` -> tap `"1 2 3 4"` -> tap `"हाँ, सही है"`.
   - Point out that RailVaani detects `Ramesh + 1234` already exists and asks for the **village name** as a tiebreaker!
   - Tap `Village: "रामपुर"` -> hear the Hindi PIN reminder spoken aloud.
3. **[0:35–0:55] Multilingual + Accented Fuzzy Matching:**
   - Tap `Fuzzy Accent: "Barabnki to Laknau 2"`.
   - Show RailVaani catching the mispronunciation and asking *"Did you mean Barabanki / Lucknow?"* -> tap `Yes`.
   - Show the booking readback aloud (`BBK -> LKO, 2 passengers, ₹20`) requiring spoken `"Yes"` before payment unlocks.
4. **[0:55–1:15] 2G / Offline Drop & Double-Charge Protection:**
   - Confirm `"Yes"` to reach Payment.
   - Switch Network Simulator to **Offline Drop** -> tap Pay -> hear *"नेटवर्क कमज़ोर है, कृपया थोड़ा इंतज़ार करें."* and show progress saved.
   - Switch back to **4G Normal** -> watch it auto-resume and issue the large-text General Ticket!
5. **[1:15–1:30] Close:**
   - Switch to **Marathi / Telugu / Tamil / Kannada** quick chip for 5 seconds to show multi-language auto-detection, then show `docker compose up` running cleanly in terminal.
