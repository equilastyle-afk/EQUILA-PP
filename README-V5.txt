EQUILA PAY V5

Added:
- Complete transaction history page
- All / Received / Sent filters
- Search by name, Pay ID and note
- Total sent, received and transaction count
- Live Firestore updates
- Login protection and Firebase logout
- Dashboard History links
- Firebase SDK version kept consistent at 10.12.2

Run locally:
1. Open this folder in VS Code.
2. Open Terminal.
3. Run: python3 -m http.server 5500
4. Open: http://localhost:5500/login.html

Important:
- Add Money is a demo wallet feature, not a real bank deposit.
- Secure transfers need the transferMoney Cloud Function deployed on Firebase Blaze plan, or Functions Emulator for local testing.

V6 UPDATE
- Added security-pin.html for creating/changing a 6-digit payment PIN.
- Send Money now requires PIN confirmation.
- transferMoney Cloud Function verifies the saved PIN hash.
- This remains a demo architecture. Production fintech PINs must be verified on a hardened backend with rate limiting and lockout controls.
