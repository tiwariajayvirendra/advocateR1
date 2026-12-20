/**
 * Firebase Readiness Configuration
 *
 * Intentionally contains NO hardcoded keys or project credentials so the
 * advocate can attach their own Firebase account later via `.env`.
 *
 * When ready to connect Firebase:
 *   1. `npm install firebase`
 *   2. Copy `.env.example` to `.env` and fill in Adv. Utkarsh Pandey's Firebase web config
 *   3. Update `YOUR_OWNER_FIREBASE_UID` in `firestore.rules` & `storage.rules`
 *   4. Enable Email/Password Auth, Cloud Firestore, and Firebase Storage in the console
 */

export interface FirebaseEnvConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  ownerEmail: string;
  ownerUid: string;
}

export const firebaseEnvConfig: FirebaseEnvConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
  ownerEmail: import.meta.env.VITE_FIREBASE_OWNER_EMAIL || 'advutkp@gmail.com',
  ownerUid: import.meta.env.VITE_FIREBASE_OWNER_UID || ''
};

export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseEnvConfig.apiKey &&
      firebaseEnvConfig.authDomain &&
      firebaseEnvConfig.projectId &&
      firebaseEnvConfig.appId
  );
}

export const FIRESTORE_COLLECTIONS = {
  profiles: 'profiles',
  profileDocId: 'utkarsh-pandey',
  inquiries: 'inquiries'
} as const;
