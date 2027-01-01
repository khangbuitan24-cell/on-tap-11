// =========================================================================
// FIREBASE AUTH (GOOGLE SIGN-IN) + CLOUD FIRESTORE ADMIN & VISIT TRACKER
// Project: tera-day-nf6vf | Database: ontap11-db (asia-southeast1)
// =========================================================================
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  setDoc,
  addDoc,
  deleteDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

const ADMIN_EMAIL = 'khangbuitan24@gmail.com';
const SESSION_VISIT_KEY = 'ontap11_cloud_visit_logged_v1';

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
};

let app = null;
let auth = null;
let db = null;
let currentUser = null;
let unsubPlayers = null;
let unsubVisits = null;
let cloudPlayers = [];
let cloudVisits = [];
let initError = null;
let listenersActive = false;

function handleFirestoreError(error, operationType, path) {
  const u = auth ? auth.currentUser : null;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid || null,
      email: u?.email || null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId || null,
      providerInfo: u?.providerData?.map(p => ({ providerId: p.providerId, email: p.email })) || []
    }
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  return errInfo;
}

function isAdminUser(user) {
  return Boolean(
    user &&
    user.email === ADMIN_EMAIL &&
    user.emailVerified === true
  );
}

function clampString(val, maxLen, fallback = '') {
  const s = String(val ?? '').trim();
  if (!s) return fallback;
  return s.slice(0, maxLen);
}

function clampInt(val, min, max) {
  const n = Math.floor(Number(val) || 0);
  return Math.max(min, Math.min(max, n));
}

function sanitizeSubject(sub) {
  return (sub === 'geo' || sub === 'chem' || sub === 'eng') ? sub : 'geo';
}

function sanitizeDevice(dev) {
  return dev === 'mobile' ? 'mobile' : 'desktop';
}

function sanitizeAction(act) {
  return (act === 'visit' || act === 'join' || act === 'play' || act === 'english') ? act : 'visit';
}

function tsToMillis(ts) {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (typeof ts.seconds === 'number') return ts.seconds * 1000;
  if (typeof ts === 'number') return ts;
  return 0;
}

function notifyUI() {
  if (typeof window.onCloudTrackerUpdate === 'function') {
    window.onCloudTrackerUpdate({
      ready: Boolean(db && auth),
      initError,
      user: currentUser,
      isAdmin: isAdminUser(currentUser),
      adminEmail: ADMIN_EMAIL,
      players: cloudPlayers,
      visits: cloudVisits,
      listenersActive
    });
  }
}

async function loadFirebaseConfig() {
  try {
    const resp = await fetch('./firebase-applet-config.json', { cache: 'no-cache' });
    if (resp.ok) {
      return await resp.json();
    }
  } catch (_) {}
  throw new Error('Không thể tải firebase-applet-config.json');
}

function stopAdminListeners() {
  if (unsubPlayers) {
    unsubPlayers();
    unsubPlayers = null;
  }
  if (unsubVisits) {
    unsubVisits();
    unsubVisits = null;
  }
  listenersActive = false;
  cloudPlayers = [];
  cloudVisits = [];
}

function startAdminListeners() {
  if (!db || !isAdminUser(currentUser)) {
    stopAdminListeners();
    notifyUI();
    return;
  }
  if (listenersActive) {
    notifyUI();
    return;
  }
  listenersActive = true;

  const playersQ = query(collection(db, 'players'), orderBy('lastSeenAt', 'desc'), limit(500));
  unsubPlayers = onSnapshot(
    playersQ,
    (snap) => {
      cloudPlayers = snap.docs.map(d => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          firstSeenMs: tsToMillis(data.firstSeenAt),
          lastSeenMs: tsToMillis(data.lastSeenAt)
        };
      });
      notifyUI();
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, 'players');
      notifyUI();
    }
  );

  const visitsQ = query(collection(db, 'visits'), orderBy('createdAt', 'desc'), limit(1000));
  unsubVisits = onSnapshot(
    visitsQ,
    (snap) => {
      cloudVisits = snap.docs.map(d => {
        const data = d.data();
        return {
          id: d.id,
          ...data,
          createdMs: tsToMillis(data.createdAt)
        };
      });
      notifyUI();
    },
    (err) => {
      handleFirestoreError(err, OperationType.LIST, 'visits');
      notifyUI();
    }
  );
}

async function upsertCurrentPlayer(stats = {}) {
  if (!db || !currentUser) return false;
  const uid = currentUser.uid;
  const playerRef = doc(db, 'players', uid);

  const displayName = clampString(
    stats.displayName || currentUser.displayName || 'Người chơi',
    60,
    'Người chơi'
  );
  const className = clampString(stats.className || '', 20, '');
  const avatar = clampString(stats.avatar || '🦊', 16, '🦊');
  const lastSubject = sanitizeSubject(stats.lastSubject);
  const device = sanitizeDevice(stats.device);

  try {
    const existing = await getDoc(playerRef);
    const prev = existing.exists() ? existing.data() : null;

    const totalAnswered = clampInt(
      Math.max(prev ? (prev.totalAnswered || 0) : 0, stats.totalAnswered || 0),
      0,
      1000000
    );
    const totalCorrect = clampInt(
      Math.min(totalAnswered, Math.max(prev ? (prev.totalCorrect || 0) : 0, stats.totalCorrect || 0)),
      0,
      totalAnswered
    );
    const bestScore = clampInt(
      Math.max(prev ? (prev.bestScore || 0) : 0, stats.bestScore || 0),
      0,
      1000000
    );
    const totalRuns = clampInt(
      Math.max(prev ? (prev.totalRuns || 0) : 0, stats.totalRuns || 0),
      0,
      100000
    );
    const engDoneCount = clampInt(
      Math.max(prev ? (prev.engDoneCount || 0) : 0, stats.engDoneCount || 0),
      0,
      500
    );

    const payload = {
      uid,
      displayName,
      className,
      avatar,
      bestScore,
      totalRuns,
      totalCorrect,
      totalAnswered,
      engDoneCount,
      lastSubject,
      device,
      firstSeenAt: prev && prev.firstSeenAt ? prev.firstSeenAt : serverTimestamp(),
      lastSeenAt: serverTimestamp()
    };

    await setDoc(playerRef, payload);
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `players/${uid}`);
    return false;
  }
}

async function logCloudVisit(details = {}) {
  if (!db || !currentUser) return false;
  const uid = currentUser.uid;
  const payload = {
    uid,
    displayName: clampString(details.displayName || currentUser.displayName || 'Người chơi', 60, 'Người chơi'),
    className: clampString(details.className || '', 20, ''),
    avatar: clampString(details.avatar || '🦊', 16, '🦊'),
    action: sanitizeAction(details.action),
    subject: sanitizeSubject(details.subject),
    score: clampInt(details.score || 0, 0, 1000000),
    device: sanitizeDevice(details.device),
    createdAt: serverTimestamp()
  };

  try {
    await addDoc(collection(db, 'visits'), payload);
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'visits');
    return false;
  }
}

async function signInWithGoogle() {
  if (!auth) throw new Error('Firebase Auth chưa sẵn sàng (kiểm tra kết nối mạng).');

  // Guard 127.0.0.1 -> localhost per Firebase Auth redirect URI policy
  const standaloneUrl = new URL(window.location.href);
  if (standaloneUrl.hostname === '127.0.0.1') {
    standaloneUrl.hostname = 'localhost';
    window.location.replace(standaloneUrl.toString());
    return null;
  }

  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  return cred.user;
}

async function signOutGoogle() {
  if (!auth) return;
  stopAdminListeners();
  await signOut(auth);
  try { sessionStorage.removeItem(SESSION_VISIT_KEY); } catch (_) {}
}

async function deleteCloudPlayer(targetUid) {
  if (!db || !isAdminUser(currentUser)) return false;
  try {
    await deleteDoc(doc(db, 'players', targetUid));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `players/${targetUid}`);
    return false;
  }
}

async function deleteCloudVisit(visitId) {
  if (!db || !isAdminUser(currentUser)) return false;
  try {
    await deleteDoc(doc(db, 'visits', visitId));
    return true;
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `visits/${visitId}`);
    return false;
  }
}

async function syncActivity(details = {}) {
  if (!db || !currentUser) return false;
  await upsertCurrentPlayer(details);
  return await logCloudVisit(details);
}

async function initCloudTracker() {
  try {
    const cfg = await loadFirebaseConfig();
    app = initializeApp(cfg);
    db = getFirestore(app, cfg.firestoreDatabaseId);
    auth = getAuth(app);

    onAuthStateChanged(auth, async (user) => {
      currentUser = user || null;
      if (currentUser) {
        // Pull local stats if available from host app
        const localSnap = typeof window.getLocalPlayerCloudSnapshot === 'function'
          ? window.getLocalPlayerCloudSnapshot(currentUser)
          : {};

        await upsertCurrentPlayer(localSnap);

        // Log one automatic visit per browser session for signed-in users
        let alreadyLogged = false;
        try {
          alreadyLogged = sessionStorage.getItem(SESSION_VISIT_KEY) === currentUser.uid;
        } catch (_) {}
        if (!alreadyLogged) {
          const ok = await logCloudVisit({ ...localSnap, action: 'visit', score: 0 });
          if (ok) {
            try { sessionStorage.setItem(SESSION_VISIT_KEY, currentUser.uid); } catch (_) {}
          }
        }

        if (isAdminUser(currentUser)) {
          startAdminListeners();
        } else {
          stopAdminListeners();
        }
      } else {
        stopAdminListeners();
      }
      notifyUI();
    });
  } catch (err) {
    initError = err instanceof Error ? err.message : String(err);
    console.warn('CloudTracker offline/init fallback:', initError);
    notifyUI();
  }
}

window.CloudTracker = {
  ADMIN_EMAIL,
  signInWithGoogle,
  signOutGoogle,
  upsertCurrentPlayer,
  logCloudVisit,
  syncActivity,
  deleteCloudPlayer,
  deleteCloudVisit,
  isAdminUser: () => isAdminUser(currentUser),
  getState: () => ({
    ready: Boolean(db && auth),
    initError,
    user: currentUser,
    isAdmin: isAdminUser(currentUser),
    adminEmail: ADMIN_EMAIL,
    players: cloudPlayers,
    visits: cloudVisits,
    listenersActive
  })
};

initCloudTracker();
