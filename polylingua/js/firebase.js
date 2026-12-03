import { firebaseConfig } from './firebase-config.js';

const V = '10.14.1', G = 'https://www.gstatic.com/firebasejs/' + V + '/';
const $ = s => document.querySelector(s);
const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('YOUR_');

let auth, db, user = null, fns = {}, timer = null, busy = false;

const setUI = txt => {
  const b = $('#authb'); if (!b) return;
  b.textContent = user ? '🚪 Chiqish' : '☁ Kirish';
  $('#sync').textContent = txt || (user ? '☁ ' + (user.displayName || user.email || '') : '');
};

async function pull() {
  if (!user || busy) return;
  busy = true;
  try {
    setUI('⏳ yuklanmoqda…');
    const ref = fns.doc(db, 'users', user.uid), snap = await fns.getDoc(ref), local = PL.get();
    if (snap.exists()) {
      const remote = JSON.parse(snap.data().state || '{}');
      if ((remote.updatedAt || 0) > (local.updatedAt || 0)) { PL.set(remote); setUI('☁ yangilandi ✓'); }
      else { await push(true); }
    } else { await push(true); }
  } catch (e) { console.error(e); setUI('⚠ sinxronlash xatosi'); }
  finally { busy = false; }
}

async function push(now) {
  if (!user) return;
  try {
    const s = PL.get();
    await fns.setDoc(fns.doc(db, 'users', user.uid), { state: JSON.stringify(s), updatedAt: s.updatedAt || Date.now() });
    setUI('☁ saqlandi ✓');
  } catch (e) { console.error(e); setUI('⚠ saqlanmadi'); }
}

// har saqlashdan keyin 2 soniya kutib bitta marta yuboradi (Firestore yozuvlarini tejaydi)
window.addEventListener('pl:saved', () => {
  if (!user) return;
  clearTimeout(timer); timer = setTimeout(push, 2000);
});

window.FB = {
  async toggle() {
    if (!configured) { PL.toast('Avval js/firebase-config.js ga Firebase kalitlarini qo\'ying'); return; }
    if (!auth) await init();
    if (user) { await fns.signOut(auth); }
    else {
      try { await fns.signInWithPopup(auth, new fns.GoogleAuthProvider()); }
      catch (e) { PL.toast('Kirish bekor qilindi yoki xato: ' + (e.code || '')); }
    }
  },
  pullNow: pull
};

async function init() {
  const [app, au, fs] = await Promise.all([import(G + 'firebase-app.js'), import(G + 'firebase-auth.js'), import(G + 'firebase-firestore.js')]);
  const a = app.initializeApp(firebaseConfig);
  auth = au.getAuth(a); db = fs.getFirestore(a);
  fns = { ...au, ...fs };
  au.onAuthStateChanged(auth, u => { user = u; setUI(); if (u) pull(); });
}

// sahifa ochilganda Firebase'ni faqat sozlangan bo'lsa yuklaymiz (aks holda 0 KB trafik)
if (configured) init();
