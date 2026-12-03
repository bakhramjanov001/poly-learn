import { firebaseConfig } from "./firebase-config.js";

const V = "10.14.1",
  G = "https://www.gstatic.com/firebasejs/" + V + "/";
const $ = (s) => document.querySelector(s);
const configured =
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("YOUR_");
const DOC_PATH = ["users", "public_user"];

let db,
  fns = {},
  timer = null,
  busy = false;

const setUI = (txt) => {
  const b = $("#authb");
  if (b) b.textContent = "☁ Ochish";
  const s = $("#sync");
  if (s) s.textContent = txt || "☁ tayyor";
};

async function pull() {
  if (!db || busy) return;
  busy = true;
  try {
    setUI("⏳ yuklanmoqda…");
    const ref = fns.doc(db, ...DOC_PATH);
    const snap = await fns.getDoc(ref);
    const local = PL.get();
    if (snap.exists()) {
      const remote = JSON.parse(snap.data().state || "{}");
      if ((remote.updatedAt || 0) > (local.updatedAt || 0)) {
        PL.set(remote);
        setUI("☁ yangilandi ✓");
      } else {
        await push(true);
      }
    } else {
      await push(true);
    }
  } catch (e) {
    console.error(e);
    setUI("⚠ sinxronlash xatosi");
  } finally {
    busy = false;
  }
}

async function push(now) {
  if (!db) return;
  try {
    const s = PL.get();
    await fns.setDoc(fns.doc(db, ...DOC_PATH), {
      state: JSON.stringify(s),
      updatedAt: s.updatedAt || Date.now(),
    });
    setUI("☁ saqlandi ✓");
  } catch (e) {
    console.error(e);
    setUI("⚠ saqlanmadi");
  }
}

window.addEventListener("pl:saved", () => {
  if (!db) return;
  clearTimeout(timer);
  timer = setTimeout(push, 2000);
});

window.FB = {
  async toggle() {
    if (!configured) {
      PL.toast("Avval js/firebase-config.js ga Firebase kalitlarini qo'ying");
      return;
    }
    if (!db) await init();
    await pull();
  },
  pullNow: pull,
};

async function init() {
  const [app, fs] = await Promise.all([
    import(G + "firebase-app.js"),
    import(G + "firebase-firestore.js"),
  ]);
  const a = app.initializeApp(firebaseConfig);
  db = fs.getFirestore(a);
  fns = fs;
  await pull();
}

if (configured) init();
