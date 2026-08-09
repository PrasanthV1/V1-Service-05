import { useEffect, type PropsWithChildren } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { authService, db, isFirebaseConfigured } from '@services/firebase'
import { useAuthStore } from '@store'
import type { AuthUser } from '@types'

const USERS_COLLECTION = 'users'

/**
 * Authentication architecture (no screens):
 *
 * 1. Subscribes to Firebase's onAuthStateChanged once, at the app root.
 * 2. On sign-in, fetches the matching `users/{uid}` Firestore document,
 *    which is where role ('customer' | 'seller') and profile fields live.
 * 3. Hydrates `useAuthStore` so any component can read `user` and
 *    `isInitializing` without prop drilling.
 *
 * Login/Register/ForgotPassword *screens* (the actual forms + UX) are
 * built in Phase 2 — this provider is the plumbing they'll sit on top of.
 */
export function AuthProvider({ children }: PropsWithChildren) {
  const setUser = useAuthStore((state) => state.setUser)
  const setInitializing = useAuthStore((state) => state.setInitializing)

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setInitializing(false)
      return
    }

    const unsubscribe = authService.onAuthStateChanged(async (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null)
        setInitializing(false)
        return
      }

      try {
        const profileSnap = await getDoc(doc(db, USERS_COLLECTION, firebaseUser.uid))
        if (profileSnap.exists()) {
          setUser(profileSnap.data() as AuthUser)
        } else {
          // Signed in with Firebase but no Firestore profile yet — the
          // Register flow (Phase 2) is responsible for creating this
          // document right after createUserWithEmailAndPassword.
          setUser(null)
        }
      } catch {
        setUser(null)
      } finally {
        setInitializing(false)
      }
    })

    return unsubscribe
  }, [setUser, setInitializing])

  return children
}
