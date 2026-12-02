import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/features/auth/AuthContext'
import { AppLayout } from '@/components/layout/AppLayout'
import '@/index.css'

// Lazy-loaded pages for code splitting (pages use named exports)
const Landing = lazy(() => import('@/pages/landing/Landing').then((m) => ({ default: m.Landing })))
const CreatorStudioLanding = lazy(() => import('@/pages/creatorstudio/CreatorStudioLanding').then((m) => ({ default: m.CreatorStudioLanding })))
const Overview = lazy(() => import('@/pages/overview/Overview').then((m) => ({ default: m.Overview })))
const SkillsHome = lazy(() => import('@/pages/skills/SkillsHome').then((m) => ({ default: m.SkillsHome })))
const SkillDetail = lazy(() => import('@/pages/skills/SkillDetail').then((m) => ({ default: m.SkillDetail })))
const LearningInterface = lazy(() => import('@/pages/skills/LearningInterface').then((m) => ({ default: m.LearningInterface })))
const XpLeaderboard = lazy(() => import('@/pages/xp/XpLeaderboard').then((m) => ({ default: m.XpLeaderboard })))
const CommunityFeed = lazy(() => import('@/pages/community/CommunityFeed').then((m) => ({ default: m.CommunityFeed })))
const CommunityChat = lazy(() => import('@/pages/community/CommunityChat').then((m) => ({ default: m.CommunityChat })))
const TutorialsHome = lazy(() => import('@/pages/tutorials/TutorialsHome').then((m) => ({ default: m.TutorialsHome })))
const TutorialView = lazy(() => import('@/pages/tutorials/TutorialView').then((m) => ({ default: m.TutorialView })))
const CreatorDashboard = lazy(() => import('@/pages/creator/CreatorDashboard').then((m) => ({ default: m.CreatorDashboard })))
const CreatorPublish = lazy(() => import('@/pages/creator/CreatorPublish').then((m) => ({ default: m.CreatorPublish })))
const SearchPage = lazy(() => import('@/pages/search/Search').then((m) => ({ default: m.SearchPage })))
const Login = lazy(() => import('@/pages/auth/Login').then((m) => ({ default: m.Login })))
const Register = lazy(() => import('@/pages/auth/Register').then((m) => ({ default: m.Register })))
const Onboarding = lazy(() => import('@/pages/onboarding/Onboarding').then((m) => ({ default: m.Onboarding })))

// Fallback component
function LoadingFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-2 border-[var(--accent)] border-t-transparent" />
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
              <Route path="/skills" element={<ProtectedRoute element={<SkillsHome />} />} />
              <Route path="/skills/:id" element={<ProtectedRoute element={<SkillDetail />} />} />
              <Route path="/skills/:id/learn/:lessonId" element={<ProtectedRoute element={<LearningInterface />} />} />
              <Route path="/xp" element={<ProtectedRoute element={<XpLeaderboard />} />} />
              <Route path="/search" element={<ProtectedRoute element={<SearchPage />} />} />
              <Route path="/community" element={<ProtectedRoute element={<CommunityFeed />} />} />
              <Route path="/community/chat" element={<ProtectedRoute element={<CommunityChat />} />} />
              <Route path="/community/post/:id" element={<ProtectedRoute element={<CommunityFeed />} />} />
              <Route path="/tutorials" element={<ProtectedRoute element={<TutorialsHome />} />} />
              <Route path="/tutorials/:id" element={<ProtectedRoute element={<TutorialView />} />} />
              <Route path="/creator" element={<ProtectedRoute element={<CreatorDashboard />} />} />
              <Route path="/creator/publish/:kind" element={<ProtectedRoute element={<CreatorPublish />} />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
)
