import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { tutorialById } from '@/data/mock/tutorials'
import type { Tutorial, Lesson } from '@/types'
import { CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Progress } from '@/components/ui/Progress'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  ArrowLeft,
  ArrowRight,
  PlayCircle,
  BookOpen,
  CheckCircle,
  Clock,
  Zap,
  Users,
  Star,
  TrendingUp,
  Eye,
  Flag,
  Link as LinkIcon,
} from 'lucide-react'

export function TutorialView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const tutorial = tutorialById(id ?? '')

  if (!tutorial) {
    return (
      <div className="glass-strong rounded-xl p-12 text-center">
        <p className="text-[var(--text-muted)]">Tutorial not found</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/tutorials')}>
          <ArrowLeft size={16} className="mr-1" /> Back to Tutorials
        </Button>
      </div>
    )
  }

  const progress = useAppStore(state => state.lessonProgress)
  const allLessons = tutorial.lessons
  const total = allLessons.length
  const completed = progress[id] ?? []
  const pct = total > 0 ? Math.round((completed.length / total) * 100) : 0
  const isStarted = completed.length > 0
  const isCompleted = completed.length >= total && total > 0
  const nextLesson = allLessons.find((l) => !completed.includes(l.id))

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden"
        style={{ height: 280 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br"
          style={{ background: tutorial.gradient }}
          animate={{ opacity: [0.3, 0.4, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div className="absolute inset-0" style={{ opacity: 1, filter: `blur(20px)` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
        </motion.div>

        <div className="relative h-full p-6 lg:p-8 flex flex-col justify-end">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="default"><Star size={12} className="mr-1" /> Featured</Badge>
            <Badge variant="outline"><TrendingUp size={12} className="mr-1" /> Trending</Badge>
            <Badge variant="subtle" className="capitalize">{tutorial.level.toLowerCase()}</Badge>
            <Badge variant="subtle">{tutorial.category}</Badge>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">{tutorial.title}</h1>
          <p className="text-white/90 text-lg max-w-2xl mb-4">{tutorial.shortDescription}</p>
          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1"><Clock size={14} /> {tutorial.estimatedTime}</span>
            <span className="flex items-center gap-1"><Zap size={14} /> +{tutorial.xpReward} XP</span>
            <span className="flex items-center gap-1"><Users size={14} /> {formatNumber(tutorial.learners)} learners</span>
          </div>
        </div>

        {/* Progress ring */}
        {isStarted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-6 right-6"
          >
            <div className="relative size-24">
              <svg className="size-24 -rotate-90">
                <circle cx="48" cy="48" r="40" fill="none" stroke="white/20" strokeWidth="6" />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="40"
                  fill="none"
                  stroke="white"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={251.2}
                  strokeDashoffset={251.2 - (pct / 100) * 251.2}
                  initial={{ strokeDashoffset: 251.2 }}
                  animate={{ strokeDashoffset: 251.2 - (pct / 100) * 251.2 }}
                  transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-xl">{pct}%</span>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {/* About */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-xl p-6"
          >
            <CardTitle className="text-xl mb-4">About this tutorial</CardTitle>
            <div className="prose prose-invert max-w-none text-[var(--text-muted)]">
              <p className="mb-4">{tutorial.description}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-[var(--text)] mb-2">What you'll learn</h4>
                  <ul className="space-y-1 text-sm">
                    {tutorial.objectives.map((o, i) => (
                      <li key={i} className="flex items-center gap-2 text-[var(--text-muted)]">
                        <CheckCircle size={14} className="text-[var(--accent)]" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--text)] mb-2">Prerequisites</h4>
                  <ul className="space-y-1 text-sm">
                    {tutorial.prerequisites.length > 0 ? (
                      tutorial.prerequisites.map((p, i) => (
                        <li key={i} className="flex items-center gap-2 text-[var(--text-muted)]">
                          <CheckCircle size={14} className="text-[var(--accent)]" />
                          {p}
                        </li>
                      ))
                    ) : (
                      <li className="text-[var(--text-faint)]">No prerequisites required</li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>

          {/* Lessons */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-strong rounded-xl p-6"
          >
            <CardTitle className="text-xl">Lesson Plan</CardTitle>
            <div className="space-y-4">
              {tutorial.lessons.map((lesson) => (
                <LessonItem
                  key={lesson.id}
                  lesson={lesson}
                  skillId={id}
                  completed={progress[id]?.includes(lesson.id) ?? false}
                  onToggle={toggleLesson}
                />
              ))}
            </div>
          </motion.section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Progress & XP */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-xl p-6 sticky top-24"
          >
            <h3 className="font-semibold text-[var(--text)] mb-4">Progress</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm text-[var(--text-muted)]">
                <span>Completed</span>
                <span className="font-medium text-[var(--text)]">{completed.length} / {total}</span>
              </div>
              <Progress value={completed.length} max={total} size={8} color="var(--accent)" />
              <div className="flex justify-between text-xs text-[var(--text-muted)]">
                <span>Progress</span>
                <span className="font-medium text-[var(--text)]">{pct}%</span>
              </div>
              {isStarted && (
                <div className="flex items-center gap-2 text-xs text-[var(--accent)]">
                  <Star size={12} /> {formatNumber(tutorial.xpReward)} XP available
                </div>
              )}
            </div>

            {isCompleted && (
              <Button
                variant="primary"
                className="w-full py-3 text-lg font-medium transition-all duration-300"
                onClick={() => navigate('/xp')}
              >
                <Star size={20} className="mr-2" /> View My XP & Leaderboard
              </Button>
            )}
          </motion.div>

          {/* Creator & Stats */}
          {(!isCompleted || total > 3) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-strong rounded-xl p-6"
            >
              <h3 className="font-semibold text-[var(--text)] mb-4">Created by</h3>
              <div className="flex items-center gap-4">
                <Avatar name={tutorial.creator.displayName} size={56} src={tutorial.creator.avatarUrl} />
                <div>
                  <p className="font-semibold text-[var(--text)]">{tutorial.creator.displayName}</p>
                  <p className="text-sm text-[var(--text-muted)]">@{tutorial.creator.username}</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-[var(--text-faint)]">
                    <span className="flex items-center gap-1"><Users size={12} /> {formatNumber(tutorial.creator.followers)} followers</span>
                    <span className="flex items-center gap-1"><Trophy size={12} /> {tutorial.creator.skillsPublished} skills</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Related Tutorials */}
          {tutorial.relatedTutorialIds && tutorial.relatedTutorialIds.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass-strong rounded-xl p-6"
            >
              <CardTitle className="text-xl mb-4">Related tutorials</CardTitle>
              <div className="grid gap-3 sm:grid-cols-2">
                {tutorial.relatedTutorialIds
                  .map((rid) => tutorialById(rid))
                  .filter(Boolean)
                  .map((t) => (
                    <Link
                      key={t!.id}
                      to={`/tutorials/${t!.id}`}
                      className="glass rounded-lg p-4 flex items-center gap-3 hover:bg-[var(--accent-soft)] transition-colors group"
                    >
                      <div
                        className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-xl"
                        style={{ background: t!.gradient }}
                      >
                        <span className="text-white text-lg">{t!.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[var(--text)] truncate">{t!.title}</p>
                        <p className="text-xs text-[var(--text-faint)]">{t!.category} • {t!.estimatedTime}</p>
                      </div>
                      <ArrowRight size={18} className="text-[var(--text-faint)] group-hover:text-[var(--accent)] transition-colors" />
                    </Link>
                  ))}
              </div>
            </motion.section>
          )}
        </div>
      </div>
    </div>
  )
}

function LessonItem({
  lesson,
  skillId,
  completed,
  onToggle,
}: {
  lesson: Lesson
  skillId: string
  completed: boolean
  onToggle: (skillId: string, lessonId: string) => boolean
}) {
  const typeIcons: Record<string, React.ElementType> = {
    video: PlayCircle,
    reading: BookOpen,
    practice: Target,
    quiz: HelpCircle,
  }
  const Icon = typeIcons[lesson.type] || BookOpen

  return (
    <button
      type="button"
      onClick={() => { onToggle(skillId, lesson.id); window.location.href = `/tutorials/${skillId}/learn/${lesson.id}`; }}
      className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-[var(--accent-soft)] transition-colors text-left group"
    >
      <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg"
        style={{ background: completed ? 'var(--accent-soft)' : 'var(--glass-bg)' }}
      >
        {completed ? (
          <CheckCircle size={18} className="text-[var(--accent)]" />
        ) : (
          <Icon size={18} className="text-[var(--text-muted)]" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-[var(--text)] truncate">{lesson.title}</p>
        <p className="text-xs text-[var(--text-faint)] flex items-center gap-2">
          <span className="capitalize">{lesson.type}</span>
          <span>•</span>
          <span>{lesson.duration}</span>
        </p>
      </div>
      {completed && <CheckCircle size={20} className="text-[var(--accent)]" />}
    </button>
  )
}