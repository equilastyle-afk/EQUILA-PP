EQUILA PAY V25 - ADMIN ACTIVATION FIX

1. Firebase Console > Firestore Database > Rules
2. Copy all content from firestore.rules and click Publish.
3. Run the project:
   python3 -m http.server 5500
4. Open one-time setup:
   http://localhost:5500/admin/setup.html
5. Sign in with amitkoli@gmail.com and its Firebase password.
6. Wait for "Admin activated successfully".
7. Open normal admin login:
   http://localhost:5500/admin/index.html

The setup page is locked to this Firebase UID:
HbjTi862VyN3czyUhoCI3OW1fvs1

After activation, you may remove the bootstrap UID exception from firestore.rules for production security.
