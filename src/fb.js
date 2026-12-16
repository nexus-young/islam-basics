// Firebase layer for the standalone Islam basics web app.
// It exposes the same small API the page used inside Claude (claude.use('db'|'user'|'assets'|'dictation'|'tts'))
// so the rest of the page stays the same.
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, doc, collection, getDoc, setDoc, updateDoc, deleteDoc, onSnapshot, arrayUnion, arrayRemove } from 'firebase/firestore';

const cfg = window.FIREBASE_CONFIG;
const configured = cfg && cfg.apiKey && !/PASTE/.test(cfg.apiKey);

const access = { state: configured ? 'loading' : 'unconfigured', email: null, name: null, uid: null, owner: null, supporters: [] };
window.appAccess = access;

let app, auth, fs;
if (configured) {
  app = initializeApp(cfg);
  auth = getAuth(app);
  fs = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
}

/* ---------- auth ---------- */
window.appAuth = {
  async signIn() {
    if (!configured) return;
    const p = new GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    try { await signInWithPopup(auth, p); location.reload(); }
    catch (e) {
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) return signInWithRedirect(auth, p);
      if (e && e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') throw e;
    }
  },
  async signOut() { if (auth) { await signOut(auth); try { localStorage.removeItem('ib-state'); } catch (e) {} location.reload(); } }
};

/* ---------- supporters (owner only) ---------- */
const accRef = () => doc(fs, 'config', 'access');
window.appSupporters = {
  list: () => access.supporters.slice(),
  async add(email) { email = String(email || '').trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('That doesn’t look like an email address.'); await updateDoc(accRef(), { supporters: arrayUnion(email) }); access.supporters = [...new Set([...access.supporters, email])]; },
  async remove(email) { await updateDoc(accRef(), { supporters: arrayRemove(email) }); access.supporters = access.supporters.filter(e => e !== email); }
};

/* ---------- db ---------- */
const split = p => p.split('/').filter(Boolean);
const db = {
  doc(path) {
    const r = doc(fs, ...split(path));
    return { set: v => setDoc(r, v), update: v => updateDoc(r, v), get: () => getDoc(r), delete: () => deleteDoc(r) };
  },
  collection(path) {
    const r = collection(fs, ...split(path));
    return { onSnapshot: (next, err) => onSnapshot(r, { includeMetadataChanges: false }, next, err) };
  }
};

/* ---------- user ---------- */
const nameCache = {};
const user = {
  id: async () => access.uid,
  isOwner: async () => access.state === 'owner',
  async profiles(ids) {
    const out = {};
    await Promise.all(ids.map(async id => {
      if (!(id in nameCache)) { try { const s = await getDoc(doc(fs, 'users', id)); nameCache[id] = s.exists() ? (s.data().name || '') : ''; } catch (e) { nameCache[id] = ''; } }
      out[id] = { name: nameCache[id] };
    }));
    return out;
  }
};

/* ---------- uploads: stored inside Firestore as data URLs (no paid storage plan needed) ---------- */
const MAX = 950000; // characters of data URL; a Firestore document can hold just under 1 MiB
const toDataURL = b => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
async function shrinkImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    let w = img.naturalWidth, h = img.naturalHeight, max = 1400;
    for (let tries = 0; tries < 6; tries++) {
      const k = Math.min(1, max / Math.max(w, h)); const c = document.createElement('canvas');
      c.width = Math.round(w * k); c.height = Math.round(h * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const d = c.toDataURL('image/jpeg', 0.78);
      if (d.length < MAX) return { data: d, type: 'image/jpeg' };
      max = Math.round(max * 0.75);
    }
    throw new Error('That image is too large to send.');
  } finally { URL.revokeObjectURL(url); }
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const assets = {
  async upload(file) {
    let data, type = file.type || 'application/octet-stream';
    if (/^image\//.test(type) && type !== 'image/gif') ({ data, type } = await shrinkImage(file));
    else data = await toDataURL(file);
    if (data.length > MAX) { const e = new Error('That recording is too long to send. Keep voice notes under about 2 minutes, or video clips under about 5 seconds.'); e.code = 'too_large'; throw e; }
    const id = newId();
    await setDoc(doc(fs, 'media', id), { data, type, by: access.uid, at: Date.now() });
    return { id, contentType: type };
  }
};
const mediaCache = new Map();
window.appMedia = async id => {
  if (!mediaCache.has(id)) mediaCache.set(id, getDoc(doc(fs, 'media', id)).then(s => s.exists() ? s.data().data : '').catch(() => ''));
  return mediaCache.get(id);
};

/* ---------- speech to text (Chrome's built-in recogniser) ---------- */
function makeDictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return null;
  let rec = null, cb = { partial: () => {}, final: () => {}, state: () => {} }, endWait = null;
  return {
    lang: 'ar-SA',
    onPartial(f) { cb.partial = f; }, onFinal(f) { cb.final = f; }, onState(f) { cb.state = f; },
    start() {
      return new Promise((resolve, reject) => {
        rec = new SR(); rec.lang = this.lang; rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
        let started = false;
        rec.onstart = () => { started = true; cb.state({ state: 'listening' }); resolve(); };
        rec.onresult = e => {
          let interim = '';
          for (let i = e.resultIndex; i < e.results.length; i++) { const r = e.results[i]; if (r.isFinal) cb.final({ text: r[0].transcript }); else interim += r[0].transcript; }
          cb.partial({ text: interim });
        };
        rec.onerror = e => { if (!started) { const er = new Error(e.error); er.code = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'not_granted' : e.error; reject(er); } };
        rec.onend = () => { cb.state({ state: 'idle', reason: 'stopped' }); rec = null; if (endWait) { endWait(); endWait = null; } };
        try { rec.start(); } catch (e) { reject(e); }
      });
    },
    stop() { return new Promise(res => { if (!rec) return res(); endWait = res; try { rec.stop(); } catch (e) { res(); } setTimeout(res, 2500); }); }
  };
}

/* ---------- read aloud ---------- */
const tts = 'speechSynthesis' in window ? {
  speak(text, o = {}) { return new Promise(res => { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = o.language === 'en' ? 'en-GB' : (o.language || 'en-GB'); u.onend = res; u.onerror = res; speechSynthesis.speak(u); }); }
} : null;

/* ---------- start up ---------- */
const dictation = makeDictation();
async function boot() {
  if (!configured) return;
  const u = await new Promise(res => { const off = onAuthStateChanged(auth, x => { off(); res(x); }); });
  if (!u) { access.state = 'signed-out'; return; }
  access.uid = u.uid; access.email = (u.email || '').toLowerCase(); access.name = u.displayName || '';
  try {
    const s = await getDoc(accRef());
    if (!s.exists()) { await setDoc(accRef(), { owner: u.uid, supporters: [] }); access.owner = u.uid; access.supporters = []; }
    else { const d = s.data(); access.owner = d.owner; access.supporters = d.supporters || []; }
    access.state = access.owner === u.uid ? 'owner' : 'supporter';
    setDoc(doc(fs, 'users', u.uid), { name: access.name, email: access.email }).catch(() => {});
  } catch (e) { access.state = 'no-access'; }
}
const ready = boot().catch(e => { console.warn(e); access.state = 'error'; });
const member = () => access.state === 'owner' || access.state === 'supporter';
window.appApi = {
  async use(name) {
    if (name === 'dictation') return dictation;
    if (name === 'tts') return tts;
    await ready;
    if (!member()) return null;
    return { db, user, assets }[name] || null;
  }
};
window.__fbResolve && window.__fbResolve(window.appApi);
document.dispatchEvent(new Event('app-auth'));
ready.then(() => document.dispatchEvent(new Event('app-auth')));
