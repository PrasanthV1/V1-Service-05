import { initializeApp, type FirebaseApp, type FirebaseOptions, getApps } from 'firebase/app'
import { type Auth, getAuth } from 'firebase/auth'
import { type Firestore, getFirestore } from 'firebase/firestore'
import { type FirebaseStorage, getStorage } from 'firebase/storage'
import { getMessaging, isSupported } from 'firebase/messaging'

/**
 * Firebase configuration.
 *
 * INTENTIONALLY reads only from environment variables — no keys are
 * hardcoded here. Backend/infra owner should create a `.env.local`
 * (see `.env.example`) with the project's real Firebase config.
 *
 * Until real values are provided, the app boots in a safe "unconfigured"
 * state: `isFirebaseConfigured` is false, and any screen that depends on
 * Firebase should show a graceful "not connected" state rather than crash.
 */
const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId
)

if (!isFirebaseConfigured && import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.warn(
    '[V1 Service] Firebase env vars are not set. Copy .env.example to .env.local ' +
      'and fill in your Firebase project config to enable Auth/Firestore/Storage.'
  )
}

const fallbackFirebaseApp = {} as FirebaseApp

export const firebaseApp: FirebaseApp = isFirebaseConfigured
  ? getApps().length
    ? getApps()[0]!
    : initializeApp(firebaseConfig)
  : fallbackFirebaseApp

export const auth: Auth = isFirebaseConfigured ? getAuth(firebaseApp) : ({} as Auth)
export const db: Firestore = isFirebaseConfigured ? getFirestore(firebaseApp) : ({} as Firestore)
export const storage: FirebaseStorage = isFirebaseConfigured
  ? getStorage(firebaseApp)
  : ({} as FirebaseStorage)

/**
 * Cloud Messaging only works in a secure, browser-supported context.
 * Lazily resolved and safe to call from anywhere (customer or seller).
 */
export async function getMessagingIfSupported() {
  if (!isFirebaseConfigured) return null
  const supported = await isSupported().catch(() => false)
  return supported ? getMessaging(firebaseApp) : null
}
