import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  getDocs,
  deleteDoc,
  collection,
  onSnapshot,
} from 'firebase/firestore';
import {
  MatchPrediction,
  MatchResult,
  TournamentPrediction,
  TournamentResult,
  UserProfile,
} from './types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const isFirebaseConfigured = !!firebaseConfig.apiKey;

let db: ReturnType<typeof getFirestore> | null = null;

if (isFirebaseConfigured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

// ---- LOCAL STORAGE FALLBACK ----
function localGet<T>(key: string): T | null {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}

function localSet(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

function localGetAll<T>(prefix: string): T[] {
  const items: T[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key?.startsWith(prefix)) {
      const raw = localStorage.getItem(key);
      if (raw) items.push(JSON.parse(raw));
    }
  }
  return items;
}

// ---- USER ----
export async function saveUser(profile: UserProfile) {
  if (db) {
    await setDoc(doc(db, 'users', profile.odName), profile);
  }
  localSet(`user_${profile.odName}`, profile);
}

export async function getUser(odName: string): Promise<UserProfile | null> {
  if (db) {
    const snap = await getDoc(doc(db, 'users', odName));
    return snap.exists() ? (snap.data() as UserProfile) : null;
  }
  return localGet(`user_${odName}`);
}

export async function getAllUsers(): Promise<UserProfile[]> {
  if (db) {
    const snap = await getDocs(collection(db, 'users'));
    return snap.docs.map(d => d.data() as UserProfile);
  }
  return localGetAll('user_');
}

export async function deleteUserAccount(odName: string) {
  if (db) {
    await deleteDoc(doc(db, 'users', odName));
    await deleteDoc(doc(db, 'tournamentPredictions', odName));
    const preds = await getDocs(collection(db, 'predictions'));
    for (const d of preds.docs) {
      if ((d.data() as MatchPrediction).odName === odName) {
        await deleteDoc(d.ref);
      }
    }
  }
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (key && (key === `user_${odName}` || key === `tpred_${odName}` || key.startsWith(`pred_${odName}_`))) {
      localStorage.removeItem(key);
    }
  }
}

// ---- MATCH PREDICTIONS ----
export async function saveMatchPrediction(pred: MatchPrediction) {
  const id = `${pred.odName}_${pred.matchId}`;
  if (db) {
    await setDoc(doc(db, 'predictions', id), pred);
  }
  localSet(`pred_${id}`, pred);
}

export async function getMatchPrediction(
  odName: string,
  matchId: string,
): Promise<MatchPrediction | null> {
  const id = `${odName}_${matchId}`;
  if (db) {
    const snap = await getDoc(doc(db, 'predictions', id));
    return snap.exists() ? (snap.data() as MatchPrediction) : null;
  }
  return localGet(`pred_${id}`);
}

export async function getAllMatchPredictions(): Promise<MatchPrediction[]> {
  if (db) {
    const snap = await getDocs(collection(db, 'predictions'));
    return snap.docs.map(d => d.data() as MatchPrediction);
  }
  return localGetAll('pred_');
}

// ---- TOURNAMENT PREDICTIONS ----
export async function saveTournamentPrediction(pred: TournamentPrediction) {
  if (db) {
    await setDoc(doc(db, 'tournamentPredictions', pred.odName), pred);
  }
  localSet(`tpred_${pred.odName}`, pred);
}

export async function getTournamentPrediction(
  odName: string,
): Promise<TournamentPrediction | null> {
  if (db) {
    const snap = await getDoc(doc(db, 'tournamentPredictions', odName));
    return snap.exists() ? (snap.data() as TournamentPrediction) : null;
  }
  return localGet(`tpred_${odName}`);
}

export async function getAllTournamentPredictions(): Promise<TournamentPrediction[]> {
  if (db) {
    const snap = await getDocs(collection(db, 'tournamentPredictions'));
    return snap.docs.map(d => d.data() as TournamentPrediction);
  }
  return localGetAll('tpred_');
}

// ---- RESULTS (admin) ----
export async function saveMatchResult(result: MatchResult) {
  if (db) {
    await setDoc(doc(db, 'results', result.matchId), result);
  }
  localSet(`result_${result.matchId}`, result);
}

export async function getMatchResult(matchId: string): Promise<MatchResult | null> {
  if (db) {
    const snap = await getDoc(doc(db, 'results', matchId));
    return snap.exists() ? (snap.data() as MatchResult) : null;
  }
  return localGet(`result_${matchId}`);
}

export async function getAllMatchResults(): Promise<MatchResult[]> {
  if (db) {
    const snap = await getDocs(collection(db, 'results'));
    return snap.docs.map(d => d.data() as MatchResult);
  }
  return localGetAll('result_');
}

export async function saveTournamentResult(result: TournamentResult) {
  if (db) {
    await setDoc(doc(db, 'tournamentResults', 'final'), result);
  }
  localSet('tournamentResult', result);
}

export async function getTournamentResult(): Promise<TournamentResult | null> {
  if (db) {
    const snap = await getDoc(doc(db, 'tournamentResults', 'final'));
    return snap.exists() ? (snap.data() as TournamentResult) : null;
  }
  return localGet('tournamentResult');
}

// ---- REALTIME LISTENERS ----
export function onMatchResults(callback: (results: MatchResult[]) => void) {
  if (db) {
    return onSnapshot(collection(db, 'results'), snap => {
      callback(snap.docs.map(d => d.data() as MatchResult));
    });
  }
  callback(localGetAll('result_'));
  return () => {};
}

export function onPredictions(callback: (preds: MatchPrediction[]) => void) {
  if (db) {
    return onSnapshot(collection(db, 'predictions'), snap => {
      callback(snap.docs.map(d => d.data() as MatchPrediction));
    });
  }
  callback(localGetAll('pred_'));
  return () => {};
}
