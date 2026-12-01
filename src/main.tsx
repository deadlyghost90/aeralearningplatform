import React, { Suspense, lazy } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import '@/index.css'

// Lazy-loaded pages for code splitting (pages use named exports)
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

// Fallback component
function LoadingFallback() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="animate-spin rounded-full h-8 w-8 border-2 border-[var(--accent)] border-t-transparent" />
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppLayout>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/skills" element={<SkillsHome />} />
            <Route path="/skills/:id" element={<SkillDetail />} />
            <Route path="/skills/:id/learn/:lessonId" element={<LearningInterface />} />
            <Route path="/xp" element={<XpLeaderboard />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/community" element={<CommunityFeed />} />
            <Route path="/community/chat" element={<CommunityChat />} />
            <Route path="/community/post/:id" element={<CommunityFeed />} />
            <Route path="/tutorials" element={<TutorialsHome />} />
            <Route path="/tutorials/:id" element={<TutorialView />} />
            <Route path="/creator" element={<CreatorDashboard />} />
            <Route path="/creator/publish/:kind" element={<CreatorPublish />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AppLayout>
    </BrowserRouter>
  </React.StrictMode>
)