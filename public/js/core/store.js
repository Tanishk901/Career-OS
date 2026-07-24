// ============================================================
//  STORE — auth + persistence layer
//  - Firebase configured + signed in  → Firestore (cross-device sync)
//  - Otherwise                         → localStorage (single device)
//  Same API either way: getState(), saveState(), onAuth(), signIn(), signOut()
// ============================================================
import { firebaseConfig, VAPID_KEY, FIREBASE_READY } from '../config/firebase-config.js';

const LOCAL_KEY = 'career-os-pwa-v1';

let fb = null;         // { app, auth, db, messaging }
let user = null;
let authCbs = [];
let saveTimer = null;

// ---------- Firebase lazy init ----------
async function initFirebase() {
  if (!FIREBASE_READY) return null;
  const [{ initializeApp }, authMod, fsMod] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js'),
  ]);
  const app = initializeApp(firebaseConfig);
  const auth = authMod.getAuth(app);
  const db = fsMod.getFirestore(app);
  fb = { app, auth, db, authMod, fsMod };
  authMod.onAuthStateChanged(auth, (u) => {
    user = u;
    authCbs.forEach((cb) => cb(u));
  });
  return fb;
}

export async function boot() {
  try { await initFirebase(); } catch (e) { console.warn('Firebase init failed, using local storage:', e); }
  // If Firebase isn't ready, fire a "no user" auth callback so UI proceeds in local mode.
  if (!fb) authCbs.forEach((cb) => cb(null));
}

export function onAuth(cb) { authCbs.push(cb); if (!fb) cb(null); else cb(user); }
export function isCloud() { return !!(fb && user); }
export function currentUser() { return user; }
export function firebaseConfigured() { return FIREBASE_READY; }

// ---------- Auth actions ----------
export async function signIn() {
  if (!fb) { alert('Firebase is not configured yet. The app is running in local-only mode. See DEPLOY.md to enable Google sign-in and cross-device sync.'); return; }
  const { GoogleAuthProvider, signInWithPopup } = fb.authMod;
  const provider = new GoogleAuthProvider();
  await signInWithPopup(fb.auth, provider);
}
export async function signOutUser() {
  if (fb) await fb.authMod.signOut(fb.auth);
}

// ---------- State load/save ----------
export async function getState() {
  if (isCloud()) {
    const { doc, getDoc } = fb.fsMod;
    const ref = doc(fb.db, 'users', user.uid);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data().state : null;
  }
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY)); } catch { return null; }
}

export function saveState(state) {
  // local write is always immediate (offline-first)
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify(state)); } catch {}
  // cloud write is debounced to limit Firestore writes
  if (isCloud()) {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try {
        const { doc, setDoc } = fb.fsMod;
        await setDoc(doc(fb.db, 'users', user.uid), { state, updatedAt: Date.now() }, { merge: true });
      } catch (e) { console.warn('cloud save failed', e); }
    }, 800);
  }
}

// ---------- Push notifications (FCM) ----------
export async function enablePush() {
  if (!fb) { alert('Push needs Firebase. See DEPLOY.md.'); return null; }
  if (!('Notification' in window)) { alert('This browser does not support notifications.'); return null; }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { alert('Notifications were not allowed. You can enable them later in browser settings.'); return null; }
  try {
    const messagingMod = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging.js');
    const messaging = messagingMod.getMessaging(fb.app);
    const reg = await navigator.serviceWorker.ready;
    const token = await messagingMod.getToken(messaging, { vapidKey: VAPID_KEY, serviceWorkerRegistration: reg });
    if (token && isCloud()) {
      const { doc, setDoc } = fb.fsMod;
      await setDoc(doc(fb.db, 'users', user.uid), { fcmToken: token, pushEnabledAt: Date.now() }, { merge: true });
    }
    // foreground messages
    messagingMod.onMessage(messaging, (payload) => {
      const n = payload.notification || {};
      new Notification(n.title || 'Career OS', { body: n.body || '', icon: '/icons/icon-192.png' });
    });
    return token;
  } catch (e) { console.warn('push enable failed', e); alert('Could not enable push: ' + e.message); return null; }
}
