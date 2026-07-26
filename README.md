# Equila Pay — GitHub Ready Final Build

This repository contains the Equila Pay customer website, admin panel, Firebase Firestore rules, and Cloud Functions.

## Main pages

- Customer home: `index.html`
- Customer dashboard: `dashboard.html`
- All services: `services-v50.html`
- Admin login: `admin/index.html`
- Admin console: `admin/v50-console.html`

## Quick local test

```bash
python3 -m http.server 5500
```

Open `http://localhost:5500`.

## GitHub Pages live link

1. Create an empty GitHub repository.
2. Upload all files from this folder to the repository root.
3. Push to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions**.
6. Open the **Actions** tab and wait for the Pages workflow to finish.

Your link will be:

```text
https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
```

## Firebase setup required

Before using login, Firestore, wallet transfers, PIN, admin tools, or live status:

1. Put your Firebase web configuration in `firebase-config.js`.
2. Replace the Firebase project ID in `.firebaserc` if needed.
3. Publish Firestore rules.
4. Deploy Cloud Functions.
5. Add your GitHub Pages domain to Firebase Authentication → Settings → Authorized domains.

Commands:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
cd functions
npm install
cd ..
firebase deploy --only firestore:rules,functions
```

For Firebase Hosting instead of GitHub Pages:

```bash
firebase deploy --only hosting
```

## Admin access

The admin user's Firestore document at `users/{uid}` must contain:

```text
role: "admin"
isAdmin: true
```

## Important

This build provides the application workflow and Firebase backend logic. Actual UPI, bank settlement, BBPS, AEPS, DMT, and payout processing requires a licensed payment provider and production-grade compliance/security review.
