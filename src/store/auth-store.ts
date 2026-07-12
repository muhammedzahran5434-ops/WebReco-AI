import { create } from 'zustand';
import type { User } from 'firebase/auth';
import { isFirebaseConfigured, getFirebaseAuth, getGoogleProvider } from '@/lib/firebase';

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  error: string | null;
  firebaseReady: boolean;

  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  initialized: false,
  error: null,
  firebaseReady: isFirebaseConfigured(),

  signInWithGoogle: async () => {
    const firebaseReady = get().firebaseReady;
    if (!firebaseReady) {
      set({ error: 'Firebase is not configured. Please follow the setup guide below to add your Firebase credentials.' });
      return;
    }

    set({ loading: true, error: null });
    try {
      const { signInWithPopup } = await import('firebase/auth');
      const firebaseAuth = await getFirebaseAuth();
      const provider = await getGoogleProvider();
      const result = await signInWithPopup(firebaseAuth, provider);
      set({ user: result.user, loading: false });
    } catch (err: unknown) {
      const error = err as { code?: string; message?: string };
      let message = 'Failed to sign in. Please try again.';
      if (error.code === 'auth/popup-closed-by-user') {
        message = 'Sign-in popup was closed.';
      } else if (error.code === 'auth/unauthorized-domain') {
        message = 'This domain is not authorized for Firebase sign-in. Please add it to your Firebase console under Authentication > Settings > Authorized domains.';
      } else if (error.code === 'auth/configuration-not-found') {
        message = 'Firebase is not configured. Please set up your Firebase credentials in .env.local';
      }
      set({ loading: false, error: message });
    }
  },

  signOut: async () => {
    const firebaseReady = get().firebaseReady;
    if (!firebaseReady) {
      set({ user: null, error: null });
      return;
    }
    try {
      const { signOut: firebaseSignOut } = await import('firebase/auth');
      const firebaseAuth = await getFirebaseAuth();
      await firebaseSignOut(firebaseAuth);
      set({ user: null, error: null });
    } catch {
      set({ error: 'Failed to sign out.' });
    }
  },

  setUser: (user: User | null) => {
    set({ user, initialized: true });
  },
}));

// Initialize auth state listener (call once in app)
let listenerInitialized = false;

export function initAuthListener() {
  if (listenerInitialized || typeof window === 'undefined') return;

  if (!isFirebaseConfigured()) {
    // No Firebase config: mark as initialized with no user
    useAuthStore.getState().setUser(null);
    return;
  }

  listenerInitialized = true;

  getFirebaseAuth().then(async (firebaseAuth) => {
    const { onAuthStateChanged } = await import('firebase/auth');
    onAuthStateChanged(firebaseAuth, (user: User | null) => {
      useAuthStore.getState().setUser(user);
    });
  });
}