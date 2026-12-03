import { getApp, getApps, initializeApp } from 'firebase/app'
import { GoogleAuthProvider, getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getDatabase, onValue, ref } from 'firebase/database'

/**
 * Firebase web configuration is public client configuration, not an authorization secret.
 * Keep access control in Authentication and Firestore Security Rules. Environment
 * overrides make it possible to point preview/production builds at a different project.
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDh6GxtnwAqbT0A_cCEQPXzsyPVJedXLAs',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'aeralearn.firebaseapp.com',
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL || 'https://aeralearn-default-rtdb.firebaseio.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'aeralearn',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'aeralearn.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '41515829960',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:41515829960:web:293af562bca4fcb646b3fd',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-F48MGDW1YK',
}

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(firebaseApp)
export const firestoreDb = getFirestore(firebaseApp)
export const realtimeDb = getDatabase(firebaseApp)

// Narrow adapter for the existing Creator Studio snapshot listeners. New code
// should use the modular Firebase Database SDK directly.
export const db = {
  ref(path: string) {
    return {
      on(event: 'value', callback: (snapshot: { val: () => unknown }) => void) {
        if (event !== 'value') throw new Error(`Unsupported Realtime Database event: ${event}`)
        return onValue(ref(realtimeDb, path), (snapshot) => callback({ val: () => snapshot.val() }))
      },
    }
  },
}

export const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })
