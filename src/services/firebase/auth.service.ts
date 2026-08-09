import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from './firebase.config'

/**
 * Thin wrapper around the Firebase Auth SDK. Deliberately has NO
 * business logic (no role checks, no Firestore writes) — that lives
 * in feature containers (see features/auth/containers). This keeps
 * the SDK swappable and testable in isolation.
 */
export const authService = {
  onAuthStateChanged(callback: (user: FirebaseUser | null) => void) {
    if (!isFirebaseConfigured) {
      callback(null)
      return () => undefined
    }

    return onAuthStateChanged(auth, callback)
  },

  /**
   * "Remember me" toggles Firebase's own persistence: local (survives
   * browser restarts) vs session (cleared when the tab closes). Must
   * be set before signIn/signUp for it to take effect.
   */
  async setRememberMe(remember: boolean) {
    if (!isFirebaseConfigured) return
    await setPersistence(auth, remember ? browserLocalPersistence : browserSessionPersistence)
  },

  async signIn(email: string, password: string) {
    if (!isFirebaseConfigured) throw new Error('Firebase is not configured')
    const credential = await signInWithEmailAndPassword(auth, email, password)
    return credential.user
  },

  async signUp(email: string, password: string, displayName: string) {
    if (!isFirebaseConfigured) throw new Error('Firebase is not configured')
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(credential.user, { displayName })
    return credential.user
  },

  async sendPasswordReset(email: string) {
    if (!isFirebaseConfigured) throw new Error('Firebase is not configured')
    await sendPasswordResetEmail(auth, email)
  },

  async signOut() {
    if (!isFirebaseConfigured) return
    await signOut(auth)
  },
}
