import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/features/auth/AuthContext'
import { AppLayout } from '@/components/layout/AppLayout'
import '@/index.css'

// ===== FIREBASE CONFIGURATION =====
// Real-time database, Firestore, and Auth (Google, Apple, Email/Password)
const firebaseConfig = {
  apiKey: "AIzaSyDh6GxtnwAqbT0A_cCEQPXzsyPVJedXLAs",
  authDomain: "aeralearn.firebaseapp.com",
  databaseURL: "https://aeralearn-default-rtdb.firebaseio.com",
  projectId: "aeralearn",
  storageBucket: "aeralearn.firebasestorage.app",
  messagingSenderId: "41515829960",
  appId: "1:41515829960:web:293af562bca4fcb646b3fd",
  measurementId: "G-F48MGDW1YK"
}

// Initialize Firebase
import { initializeApp } from 'firebase/app'
import { getAuth, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, GoogleAuthProvider, AppleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseApp = initializeApp(firebaseConfig)
export const auth = getAuth(firebaseApp)
export const db = getFirestore(firebaseApp)

const googleProvider = new GoogleAuthProvider()
const appleProvider = new AppleAuthProvider()

// ===== LAZY-LOADED PAGES =====
const Landing = lazy(() => import('@/pages/landing/IntroLanding').then((m) => ({ default: m.IntroLanding })))
const CreatorStudioLanding = lazy(() => import('@/pages/creatorstudio/CreatorStudioLanding').then((m) => ({ default: m.CreatorStudioLanding })))
const Overview = lazy(() => import('@/pages/overview/Overview').then((m) => ({ default: m.Overview })))
const SkillsHome = lazy(() => import('@/pages/skills/SkillsHome').then((m) => ({ default: m.SkillsHome })))
const SkillDetail = lazy(() => import('@/pages/skills/SkillDetail').then((m) => ({ default: m.SkillDetail })))
const LearningInterface = lazy(() => import('@/pages/skills/LearningInterface').then((m) => ({ default: m.LearningInterface })))
const XpLeaderboard = lazy(() => import('@/pages/xp/XpLeaderboard').then((m) => ({ default: m.XpLeaderboard })))
const SearchPage = lazy(() => import('@/pages/search/Search').then((m) => ({ default: m.SearchPage })))
const CommunityFeed = lazy(() => import('@/pages/community/CommunityFeed').then((m) => ({ default: m.CommunityFeed })))
const CommunityChat = lazy(() => import('@/pages/community/CommunityChat').then((m) => ({ default: m.CommunityChat })))
const TutorialsHome = lazy(() => import('@/pages/tutorials/TutorialsHome').then((m) => ({ default: m.TutorialsHome })))
const TutorialView = lazy(() => import('@/pages/tutorials/TutorialView').then((m) => ({ default: m.TutorialView })))
const CreatorDashboard = lazy(() => import('@/pages/creator/CreatorDashboard').then((m) => ({ default: m.CreatorDashboard })))
const CreatorPublish = lazy(() => import('@/pages/creator/CreatorPublish').then((m) => ({ default: m.CreatorPublish })))
const CreatorStudio = lazy(() => import('@/pages/creatorstudio/CreatorStudio').then((m) => ({ default: m.CreatorStudio })))
const SearchPage = lazy(() => import('@/pages/search/Search').then((m) => ({ default: m.SearchPage })))

// ===== COMPONENTS =====
function LoadingFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-2 border-[var(--aera-indigo-500)] border-t-transparent" />
    </div>
  )
}

// Auth guard — redirects unauthenticated users to /login, authenticated away from login/register
function RequireAuth({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }
  return <>{children}</>
}

function ProtectedRoute({ element }: { element: React.ReactNode }) {
  return (
    <RequireAuth>
      {element}
    </RequireAuth>
  )
}

// ===== AUTH BUTTON COMPONENT =====
function AuthButtons() {
  const { isAuthenticated, currentUser } = useAuth()

  if (isAuthenticated && currentUser) {
    return (
      <div className="flex items-center gap-3">
        <span className="text-sm text-aera-text-muted">
          Welcome, {currentUser.displayName || currentUser.email?.split('@')[0] || 'User'}
        </span>
        <GlassButton variant="ghost" size="sm" onClick={() => auth.signOut()}>
          Sign Out
        </GlassButton>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <GlassButton
        variant="primary"
        size="sm"
        onClick={() => signInWithPopup(auth, googleProvider)}
      >
        Continue with Google
      </GlassButton>
      <GlassButton
        variant="secondary"
        size="sm"
        onClick={() => signInWithPopup(auth, appleProvider)}
      >
        Continue with Apple
      </GlassButton>
      <GlassButton
        variant="ghost"
        size="sm"
        onClick={() => {
          const email = prompt('Enter your email')
          const password = prompt('Enter your password')
          if (email && password) {
            createUserWithEmailAndPassword(auth, email, password)
          }
        }}
      >
        Continue with Email
      </GlassButton>
    </div>
  )
}

// ===== NAVIGATION COMPONENTS =====
const navRoutes = [
  { key: 'overview', label: 'Dashboard', href: '/app/overview', icon: 'Trophy' },
  { key: 'skills', label: 'My Skills', href: '/app/skills', icon: 'BookOpen' },
  { key: 'xp', label: 'XP & Leaderboard', href: '/app/xp', icon: 'Target' },
  { key: 'tutorials', label: 'Tutorials', href: '/app/tutorials', icon: 'PlayCircle' },
  { key: 'community', label: 'Community', href: '/app/community', icon: 'Users' },
  { key: 'creator', label: 'Creator Studio', href: '/app/creator', icon: 'PenTool' },
]

// ===== ReactDOM Render =====
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            {/* Landing — no sidebar/topbar */}
            <Route path="/" element={<Landing />} />

            {/* Creator Studio public route */}
            <Route path="/creatorstudio" element={<CreatorStudioLanding />} />

            {/* Auth routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/onboarding" element={<Onboarding />} />

            {/* App routes — with sidebar/topbar, protected */}
            <Route element={<AppLayout />}>
              <Route path="/app" element={<ProtectedRoute element={<Navigate to="/app/overview" replace />} />} />
              <Route path="/app/overview" element={<ProtectedRoute element={<Overview />} />} />
              <Route path="/app/skills" element={<ProtectedRoute element={<SkillsHome />} />} />
              <Route path="/app/skills/:id" element={<ProtectedRoute element={<SkillDetail />} />} />
              <Route path="/app/skills/:id/learn/:lessonId" element={<ProtectedRoute element={<LearningInterface />} />} />
              <Route path="/app/xp" element={<ProtectedRoute element={<XpLeaderboard />} />} />
              <Route path="/app/search" element={<ProtectedRoute element={<SearchPage />} />} />
              <Route path="/app/community" element={<ProtectedRoute element={<CommunityFeed />} />} />
              <Route path="/app/community/chat" element={<ProtectedRoute element={<CommunityChat />} />} />
              <Route path="/app/community/post/:id" element={<ProtectedRoute element={<CommunityFeed />} />} />
              <Route path="/app/tutorials" element={<ProtectedRoute element={<TutorialsHome />} />} />
              <Route path="/app/tutorials/:id" element={<ProtectedRoute element={<TutorialView />} />} />
              <Route path="/app/creator" element={<ProtectedRoute element={<CreatorDashboard />} />} />
              <Route path="/app/creator/publish/:kind" element={<ProtectedRoute element={<CreatorPublish />} />} />
              <Route path="/app/creator/studio" element={<ProtectedRoute element={<CreatorStudio />} />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)