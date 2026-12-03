import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, firestoreDb, googleProvider } from '@/services/firebase'

interface AuthContextValue {
  user: User | null
  currentUser: User | null
  isAuthenticated: boolean
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (displayName: string, email: string, password: string) => Promise<User>
  loginWithGoogle: () => Promise<void>
  sendPasswordReset: (email: string) => Promise<void>
  logout: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

async function saveUserProfile(user: User, displayName?: string) {
  const profileName = displayName?.trim() || user.displayName || user.email?.split('@')[0] || 'Learner'
  await setDoc(doc(firestoreDb, 'users', user.uid), {
    uid: user.uid,
    email: user.email,
    displayName: profileName,
    photoURL: user.photoURL ?? null,
    emailVerified: user.emailVerified,
    updatedAt: serverTimestamp(),
    createdAt: serverTimestamp(),
  }, { merge: true })
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => onAuthStateChanged(auth, (nextUser) => {
    setUser(nextUser)
    setLoading(false)
    if (nextUser) void saveUserProfile(nextUser).catch((error) => {
      console.error('Unable to sync the learner profile to Firestore.', error)
    })
  }), [])

  const login = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), password)
  }, [])

  const register = useCallback(async (displayName: string, email: string, password: string) => {
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
    await updateProfile(credential.user, { displayName: displayName.trim() })
    await saveUserProfile(credential.user, displayName)
    return credential.user
  }, [])

  const loginWithGoogle = useCallback(async () => {
    const credential = await signInWithPopup(auth, googleProvider)
    await saveUserProfile(credential.user)
  }, [])

  const sendPasswordReset = useCallback(async (email: string) => {
    await sendPasswordResetEmail(auth, email.trim())
  }, [])

  const logout = useCallback(async () => {
    await signOut(auth)
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    currentUser: user,
    isAuthenticated: Boolean(user),
    loading,
    login,
    register,
    loginWithGoogle,
    sendPasswordReset,
    logout,
    signOut: logout,
  }), [user, loading, login, register, loginWithGoogle, sendPasswordReset, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used within AuthProvider')
  return value
}
