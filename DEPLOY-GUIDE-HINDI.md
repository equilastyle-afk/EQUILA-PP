# Equila Pay ko GitHub se Live Karne ka Tarika

## 1. GitHub repository banao

GitHub par **New repository** dabao.

Repository name:

```text
equila-pay
```

Public ya Private select karke **Create repository** dabao.

## 2. VS Code me project kholo

Terminal me project folder ke andar ye commands chalao:

```bash
git init
git add .
git commit -m "Equila Pay final GitHub build"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/equila-pay.git
git push -u origin main
```

`YOUR-USERNAME` ki jagah apna GitHub username likhna hai.

## 3. GitHub Pages on karo

Repository me:

```text
Settings → Pages → Source: GitHub Actions
```

Phir **Actions** tab kholo. Green tick aane ke baad live link milega:

```text
https://YOUR-USERNAME.github.io/equila-pay/
```

## 4. Firebase Authorized Domain add karo

Firebase Console me:

```text
Authentication → Settings → Authorized domains → Add domain
```

Domain me sirf ye likho:

```text
YOUR-USERNAME.github.io
```

## 5. Firebase backend deploy karo

```bash
npm install -g firebase-tools
firebase login
firebase use --add
cd functions
npm install
cd ..
firebase deploy --only firestore:rules,functions
```

## 6. Admin account check karo

Firestore me:

```text
users → ADMIN_UID
```

Fields:

```text
role = admin
isAdmin = true
```

## Final pages

Customer:

```text
https://YOUR-USERNAME.github.io/equila-pay/
```

Admin:

```text
https://YOUR-USERNAME.github.io/equila-pay/admin/
```
