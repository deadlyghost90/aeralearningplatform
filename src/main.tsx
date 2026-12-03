import React, { Suspense, lazy, type ReactNode } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/features/auth/AuthContext'
import { AppLayout } from '@/components/layout/AppLayout'
import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { Onboarding } from '@/pages/onboarding/Onboarding'
import '@/index.css'

const Landing = lazy(() => import('@/pages/landing/IntroLanding').then((module) => ({ default: module.IntroLanding })))
const CreatorStudioLanding = lazy(() => import('@/pages/creatorstudio/CreatorStudioLanding').then((module) => ({ default: module.CreatorStudioLanding })))
const Overview = lazy(() => import('@/pages/overview/Overview').then((module) => ({ default: module.Overview })))
const SkillsHome = lazy(() => import('@/pages/skills/SkillsHome').then((module) => ({ default: module.SkillsHome })))
const SkillDetail = lazy(() => import('@/pages/skills/SkillDetail').then((module) => ({ default: module.SkillDetail })))
const LearningInterface = lazy(() => import('@/pages/skills/LearningInterface').then((module) => ({ default: module.LearningInterface })))
const XpLeaderboard = lazy(() => import('@/pages/xp/XpLeaderboard').then((module) => ({ default: module.XpLeaderboard })))
const SearchPage = lazy(() => import('@/pages/search/Search').then((module) => ({ default: module.SearchPage })))
const CommunityFeed = lazy(() => import('@/pages/community/CommunityFeed').then((module) => ({ default: module.CommunityFeed })))
const CommunityChat = lazy(() => import('@/pages/community/CommunityChat').then((module) => ({ default: module.CommunityChat })))
const TutorialsHome = lazy(() => import('@/pages/tutorials/TutorialsHome').then((module) => ({ default: module.TutorialsHome })))
const TutorialView = lazy(() => import('@/pages/tutorials/TutorialView').then((module) => ({ default: module.TutorialView })))
const CreatorDashboard = lazy(() => import('@/pages/creator/CreatorDashboard').then((module) => ({ default: module.CreatorDashboard })))
const CreatorPublish = lazy(() => import('@/pages/creator/CreatorPublish').then((module) => ({ default: module.CreatorPublish })))
const CreatorStudio = lazy(() => import('@/pages/creatorstudio/CreatorStudio').then((module) => ({ default: module.CreatorStudio })))

function LoadingFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)]" role="status" aria-label="Loading">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
    </div>
  )
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return <LoadingFallback />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

function ApplicationRoutes() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/creatorstudio" element={<CreatorStudioLanding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
        <Route element={<AppLayout />}>
          <Route path="/app" element={<ProtectedRoute><Navigate to="/app/overview" replace /></ProtectedRoute>} />
          <Route path="/app/overview" element={<ProtectedRoute><Overview /></ProtectedRoute>} />
          <Route path="/app/skills" element={<ProtectedRoute><SkillsHome /></ProtectedRoute>} />
          <Route path="/app/skills/:id" element={<ProtectedRoute><SkillDetail /></ProtectedRoute>} />
          <Route path="/app/skills/:id/learn/:lessonId" element={<ProtectedRoute><LearningInterface /></ProtectedRoute>} />
          <Route path="/app/xp" element={<ProtectedRoute><XpLeaderboard /></ProtectedRoute>} />
          <Route path="/app/search" element={<ProtectedRoute><SearchPage /></ProtectedRoute>} />
          <Route path="/app/community" element={<ProtectedRoute><CommunityFeed /></ProtectedRoute>} />
          <Route path="/app/community/chat" element={<ProtectedRoute><CommunityChat /></ProtectedRoute>} />
          <Route path="/app/community/post/:id" element={<ProtectedRoute><CommunityFeed /></ProtectedRoute>} />
          <Route path="/app/tutorials" element={<ProtectedRoute><TutorialsHome /></ProtectedRoute>} />
          <Route path="/app/tutorials/:id" element={<ProtectedRoute><TutorialView /></ProtectedRoute>} />
          <Route path="/app/creator" element={<ProtectedRoute><CreatorDashboard /></ProtectedRoute>} />
          <Route path="/app/creator/publish/:kind" element={<ProtectedRoute><CreatorPublish /></ProtectedRoute>} />
          <Route path="/app/creator/studio/*" element={<ProtectedRoute><CreatorStudio /></ProtectedRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter><ApplicationRoutes /></BrowserRouter>
    </AuthProvider>
  </React.StrictMode>,
)
