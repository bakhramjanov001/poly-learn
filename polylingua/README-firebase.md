# Firebase ulash (5 qadam)
1. console.firebase.google.com → Add project
2. Build → Authentication → Sign-in method → **Google** ni yoqing
3. Build → Firestore Database → Create (production mode) → Rules ga `firestore.rules` ichidagini qo'ying
4. Project settings → Web app (</>) → `firebaseConfig` ni `js/firebase-config.js` ga qo'ying
5. Authentication → Settings → Authorized domains ga saytingiz domenini qo'shing

Eslatma: ES-modul bo'lgani uchun `file://` emas, server orqali oching
(`python -m http.server` yoki Firebase Hosting / GitHub Pages / Netlify).
