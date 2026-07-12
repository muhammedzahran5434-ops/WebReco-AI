import { initializeApp, getApps, getApp, getApps as _getApps } from 'firebase/app';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
};

export function isFirebaseConfigured(): boolean {
  return !!(
    firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId
  );
}

let _app: ReturnType<typeof initializeApp> | null = null;
let _auth: ReturnType<typeof import('firebase/auth').getAuth> | null = null;
let _googleProvider: ReturnType<typeof import('firebase/auth').GoogleAuthProvider> | null = null;

export async function getFirebaseApp() {
  if (_app) return _app;
  const { initializeApp: init, getApps, getApp } = await import('firebase/app');
  _app = getApps().length === 0 ? init(firebaseConfig) : getApp();
  return _app;
}

export async function getFirebaseAuth() {
  if (_auth) return _auth;
  const { getAuth } = await import('firebase/auth');
  const app = await getFirebaseApp();
  _auth = getAuth(app);
  return _auth;
}

export async function getGoogleProvider() {
  if (_googleProvider) return _googleProvider;
  const { GoogleAuthProvider } = await import('firebase/auth');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  _googleProvider = provider;
  return provider;
}

// Also export config for reference
export { firebaseConfig };