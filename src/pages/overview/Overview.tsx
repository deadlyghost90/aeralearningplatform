import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CheckCircle2, Clock3, Flame, GraduationCap, Search, Sparkles, Trophy, Users } from 'lucide-react'
import { useAuth } from '@/features/auth/AuthContext'
import { useAppStore } from '@/features/state/AppStore'
import { SKILLS } from '@/data/mock/skills'
import './aera-dashboard.css'

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase()).join('') || 'A'
}

export function Overview() {
  const { user } = useAuth()
  const { xp, lessonProgress } = useAppStore()
  const [query, setQuery] = useState('')
  const displayName = user?.displayName?.trim() || user?.email?.split('@')[0] || 'Learner'
  const firstName = displayName.split(/\s+/)[0]
  const learning = useMemo(() => SKILLS.map((skill) => {
    const lessons = skill.chapters.flatMap((chapter) => chapter.lessons)
    const completed = lessonProgress[skill.id] ?? []
    const completedCount = lessons.filter((lesson) => completed.includes(lesson.id)).length
    const nextLesson = lessons.find((lesson) => !completed.includes(lesson.id))
    const progress = lessons.length ? Math.round((completedCount / lessons.length) * 100) : 0
    return { skill, lessons, completedCount, nextLesson, progress }
  }).filter((item) => `${item.skill.title} ${item.skill.category}`.toLowerCase().includes(query.toLowerCase())), [lessonProgress, query])
  const inProgress = learning.filter((item) => item.progress > 0 && item.progress < 100)
  const completedLessons = Object.values(lessonProgress).reduce((total, ids) => total + ids.length, 0)
  const started = learning.filter((item) => item.progress > 0)
  const featured = inProgress[0] ?? learning.find((item) => item.progress < 100) ?? learning[0]

  if (!featured) return <section className="aera-dashboard"><div className="aera-empty"><h1>Welcome to Aera Learning</h1><p>Your learning catalog is being prepared.</p></div></section>

  return (
    <section className="aera-dashboard" aria-label="Learner dashboard">
      <div className="aera-heading-row">
        <div><div className="aera-kicker"><Sparkles size={14} /> YOUR LEARNING SPACE</div><h1>Welcome back, {firstName}</h1><p>Small, consistent steps build skills that last. Pick up where you left off.</p></div>
        <Link className="aera-primary" to={featured.nextLesson ? `/app/skills/${featured.skill.id}/learn/${featured.nextLesson.id}` : `/app/skills/${featured.skill.id}`}><BookOpen size={16} /> Continue learning <ArrowRight size={15} /></Link>
      </div>
      <div className="aera-stats" aria-label="Your learning at a glance">
        <article className="aera-stat"><span className="aera-stat-icon coral"><BookOpen size={18} /></span><strong>{started.length}</strong><span>Learning paths started</span><small>Based on your completed lessons</small></article>
        <article className="aera-stat"><span className="aera-stat-icon green"><CheckCircle2 size={18} /></span><strong>{completedLessons}</strong><span>Lessons completed</span><small>Saved to your learner account</small></article>
        <article className="aera-stat"><span className="aera-stat-icon violet"><Trophy size={18} /></span><strong>{xp.toLocaleString()}</strong><span>Learning XP</span><small>Earned from your activity</small></article>
        <article className="aera-stat"><span className="aera-stat-icon amber"><GraduationCap size={18} /></span><strong>{SKILLS.length}</strong><span>Available learning paths</span><small>Explore the course catalog</small></article>
      </div>
      <div className="aera-dashboard-grid">
        <section className="aera-panel aera-courses">
          <div className="aera-section-heading"><div><span className="aera-eyebrow">YOUR PERSONALIZED CATALOG</span><h2>Learning paths</h2></div><Link to="/app/skills" className="aera-text-link">Browse all <ArrowRight size={15} /></Link></div>
          <label className="aera-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a skill or topic" aria-label="Search learning paths" /></label>
          <div className="aera-course-list">
            {learning.slice(0, 5).map(({ skill, lessons, completedCount, nextLesson, progress }) => <article className="aera-course" key={skill.id}>
              <span className="aera-course-icon" aria-hidden="true">{skill.category.slice(0, 1)}</span>
              <div className="aera-course-copy"><span className="aera-course-category">{skill.category} · {skill.difficulty}</span><Link to={`/app/skills/${skill.id}`} className="aera-course-title">{skill.title}</Link><span className="aera-course-detail"><Clock3 size={12} /> {completedCount} of {lessons.length} lessons completed</span></div>
              <div className="aera-course-progress"><div><span>Progress</span><b>{progress}%</b></div><span className="aera-progress-track"><i style={{ width: `${progress}%` }} /></span><Link to={nextLesson ? `/app/skills/${skill.id}/learn/${nextLesson.id}` : `/app/skills/${skill.id}`} aria-label={`Continue ${skill.title}`}><ArrowRight size={16} /></Link></div>
            </article>)}
            {learning.length === 0 && <div className="aera-empty"><p>No learning paths match “{query}”. Try another search.</p></div>}
          </div>
        </section>
        <aside className="aera-side-stack">
          <section className="aera-panel aera-focus"><div className="aera-section-heading"><div><span className="aera-eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>{featured.progress ? 'Continue your path' : 'Choose your first path'}</h2></div><span className="aera-focus-icon"><Sparkles size={17} /></span></div>
            <div className="aera-focus-card"><span>{featured.skill.category}</span><h3>{featured.skill.title}</h3><p>{featured.skill.shortDescription}</p><div className="aera-focus-meter"><div><span>Course progress</span><b>{featured.progress}%</b></div><span className="aera-progress-track"><i style={{ width: `${featured.progress}%` }} /></span></div><Link to={featured.nextLesson ? `/app/skills/${featured.skill.id}/learn/${featured.nextLesson.id}` : `/app/skills/${featured.skill.id}`} className="aera-text-link">{featured.nextLesson ? 'Open next lesson' : 'View learning path'} <ArrowRight size={15} /></Link></div>
          </section>
          <section className="aera-panel aera-shortcuts"><div className="aera-section-heading"><div><span className="aera-eyebrow">EXPLORE THE PLATFORM</span><h2>Keep growing</h2></div></div>
            <Link to="/app/tutorials" className="aera-shortcut"><span className="aera-shortcut-icon peach"><BookOpen size={17} /></span><span><b>Tutorial library</b><small>Learn through focused guides</small></span><ArrowRight size={15} /></Link>
            <Link to="/app/community" className="aera-shortcut"><span className="aera-shortcut-icon blue"><Users size={17} /></span><span><b>Learning community</b><small>Share ideas with other learners</small></span><ArrowRight size={15} /></Link>
            <Link to="/app/xp" className="aera-shortcut"><span className="aera-shortcut-icon gold"><Flame size={17} /></span><span><b>Your achievements</b><small>Review XP and milestones</small></span><ArrowRight size={15} /></Link>
          </section>
          <section className="aera-profile-note"><span className="aera-avatar">{initials(displayName)}</span><div><b>{displayName}</b><small>{user?.email || 'Learner account'}</small></div><span className="aera-live-dot" title="Signed in" /></section>
        </aside>
      </div>
      <footer className="aera-footer"><span>Your progress is private to your account and syncs when Firebase is configured.</span><Link to="/app/search">Discover more <ArrowRight size={13} /></Link></footer>
    </section>
  )
}
