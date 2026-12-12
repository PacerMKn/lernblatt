// Synchronisierung zwischen Geräten über Firebase (Anmeldung + Firestore).
// Alle Geräte einer Familie melden sich mit demselben Familienkonto an.
// Daten liegen unter families/{uid}/profiles und families/{uid}/events.
import * as store from './store.js';

const VERSION = '13.2.0';
const CDN = `https://www.gstatic.com/firebasejs/${VERSION}/`;

// Lädt Firebase und gibt eine kleine Schnittstelle zurück (für Tests austauschbar).
export async function loadFirebase(config) {
  const [appM, authM, fsM] = await Promise.all([
    import(`${CDN}firebase-app.js`),
    import(`${CDN}firebase-auth.js`),
    import(`${CDN}firebase-firestore.js`),
  ]);
  const app = appM.initializeApp(config);
  const auth = authM.getAuth(app);
  let db;
  try {
    db = fsM.initializeFirestore(app, { localCache: fsM.persistentLocalCache() });
  } catch (e) {
    db = fsM.getFirestore(app);
  }
  return {
    onUser: (cb) => authM.onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email } : null)),
    signIn: (email, pw) => authM.signInWithEmailAndPassword(auth, email, pw),
    signOut: () => authM.signOut(auth),
    reset: (email) => authM.sendPasswordResetEmail(auth, email),
    watch: (uid, coll, onDocs, onError) => fsM.onSnapshot(
      fsM.collection(db, 'families', uid, coll),
      (snap) => onDocs(snap.docChanges()
        .filter((c) => c.type !== 'removed' && !c.doc.metadata.hasPendingWrites)
        .map((c) => c.doc.data())),
      onError,
    ),
    put: (uid, coll, id, value) => fsM.setDoc(fsM.doc(db, 'families', uid, coll, id), value),
  };
}

const MESSAGES = {
  'auth/invalid-credential': 'E-Mail oder Passwort stimmt nicht.',
  'auth/wrong-password': 'E-Mail oder Passwort stimmt nicht.',
  'auth/user-not-found': 'E-Mail oder Passwort stimmt nicht.',
  'auth/invalid-email': 'Die E-Mail-Adresse ist ungültig.',
  'auth/missing-password': 'Bitte das Passwort eingeben.',
  'auth/too-many-requests': 'Zu viele Versuche. Bitte später noch einmal probieren.',
  'auth/network-request-failed': 'Keine Internetverbindung.',
  'permission-denied': 'Keine Berechtigung. Sind die Firestore-Regeln veröffentlicht?',
  unavailable: 'Gerade keine Verbindung. Es wird später synchronisiert.',
};
export const message = (e) => MESSAGES[e && e.code] || `Fehler: ${(e && (e.code || e.message)) || 'unbekannt'}`;

export function createSync(data, { onChange, onStatus, save }) {
  let fb = null;
  let user = null;
  let unsub = [];
  let profilesReady = false;
  const inflight = new Set();
  const status = { state: 'off', email: null, error: null };
  const emit = () => onStatus({ ...status });

  function refresh() {
    if (!user) return;
    const p = store.pending(data);
    status.state = p.profiles.length || p.events.length || !profilesReady ? 'syncing' : 'synced';
    emit();
  }

  function fail(e) {
    status.error = message(e);
    emit();
  }

  function push() {
    if (!fb || !user || !profilesReady) return;
    const uid = user.uid;
    const { profiles, events } = store.pending(data);
    for (const p of profiles) {
      const key = `p:${p.id}:${p.updatedAt}`;
      if (inflight.has(key)) continue;
      inflight.add(key);
      fb.put(uid, 'profiles', p.id, store.payload(p))
        .then(() => {
          const cur = data.profiles[p.id];
          if (cur && cur.updatedAt === p.updatedAt) { cur.synced = true; cur.known = true; save(); }
          status.error = null;
        })
        .catch(fail)
        .finally(() => { inflight.delete(key); refresh(); });
    }
    for (const ev of events) {
      const key = `e:${ev.id}:${ev.pid}`;
      if (inflight.has(key)) continue;
      inflight.add(key);
      fb.put(uid, 'events', ev.id, store.payload(ev))
        .then(() => {
          const cur = data.events[ev.id];
          if (cur && cur.pid === ev.pid) { cur.synced = true; save(); }
          status.error = null;
        })
        .catch(fail)
        .finally(() => { inflight.delete(key); refresh(); });
    }
    refresh();
  }

  function attach(u) {
    user = u;
    status.email = u.email;
    status.error = null;
    profilesReady = false;
    refresh();
    unsub.push(fb.watch(u.uid, 'profiles', (docs) => {
      let changed = false;
      for (const d of docs) changed = store.mergeProfile(data, d) || changed;
      profilesReady = true;
      if (store.foldDuplicates(data)) changed = true;
      save();
      if (changed) onChange();
      push();
    }, fail));
    unsub.push(fb.watch(u.uid, 'events', (docs) => {
      let changed = false;
      for (const d of docs) changed = store.mergeEvent(data, d) || changed;
      save();
      if (changed) onChange();
      push();
    }, fail));
  }

  function detach() {
    unsub.forEach((f) => f());
    unsub = [];
    user = null;
    profilesReady = false;
    status.state = fb ? 'signed-out' : 'off';
    status.email = null;
    emit();
  }

  return {
    get configured() { return !!fb; },
    start(adapter) {
      fb = adapter;
      status.state = 'connecting';
      emit();
      fb.onUser((u) => { detach(); if (u) attach(u); });
    },
    unavailable() { status.state = 'unavailable'; status.error = 'Synchronisierung gerade nicht erreichbar. Bist du online?'; emit(); },
    push,
    async signIn(email, pw) {
      if (!fb) return 'Synchronisierung gerade nicht erreichbar. Bist du online?';
      status.error = null;
      try { await fb.signIn(email.trim(), pw); return null; } catch (e) { return message(e); }
    },
    async signOut() { await fb.signOut(); },
    async reset(email) {
      if (!fb) return 'Synchronisierung gerade nicht erreichbar. Bist du online?';
      try { await fb.reset(email.trim()); return null; } catch (e) { return message(e); }
    },
  };
}
