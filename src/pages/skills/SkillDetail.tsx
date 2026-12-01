import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { skillById } from '@/data/mock/skills'
import type { Chapter, Lesson } from '@/types'
import { CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Progress } from '@/components/ui/Progress'
import { cn } from '@/utils/cn'
import { formatNumber } from '@/utils/format'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  PlayCircle,
  CheckCircle,
  Clock,
  Zap,
  Users,
  Star,
  TrendingUp,
  Share2,
  Download,
  Flag,
  ChevronDown,
  Target,
  Trophy,
  HelpCircle,
  Plus,
} from 'lucide-react'

export function SkillDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { lessonProgress, toggleLesson } = useAppStore()
  const skill = skillById(id ?? '')

  if (!skill) {
    return (
      <div className="glass-strong rounded-xl p-12 text-center">
        <p className="text-[var(--text-muted)]">Skill not found</p>
        <Button variant="secondary" className="mt-4" onClick={() => navigate('/skills')}>
          <ArrowLeft size={16} className="mr-1" /> Back to Skills
        </Button>
      </div>
    )
  }

  const progress = lessonProgress[skill.id] ?? []
  const allLessons = skill.chapters.flatMap((c) => c.lessons)
  const total = allLessons.length
  const completed = progress.length
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0
  const isStarted = completed > 0
  const isCompleted = completed >= total && total > 0
  const nextLesson = allLessons.find((l) => !progress.includes(l.id))

  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 200], [1, 0])
  const headerBlur = useTransform(scrollY, [0, 100], [0, 20])

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden"
        style={{ height: 320 }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-br"
          style={{ background: skill.gradient }}
          animate={{ opacity: [0.3, 0.4, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div className="absolute inset-0" style={{ opacity: headerOpacity, filter: `blur(${headerBlur}px)` }}>
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-transparent" />
        </motion.div>

        <div className="relative h-full p-6 lg:p-8 flex flex-col justify-end">
          <div className="flex items-center gap-2 mb-3">
            {skill.featured && <Badge variant="default"><Star size={12} className="mr-1" /> Featured</Badge>}
            {skill.trending && <Badge variant="outline"><TrendingUp size={12} className="mr-1" /> Trending</Badge>}
            <Badge variant="subtle" className="capitalize">{skill.difficulty.toLowerCase()}</Badge>
            <Badge variant="subtle">{skill.category}</Badge>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold text-white mb-3">{skill.title}</h1>
          <p className="text-white/90 text-lg max-w-2xl mb-4">{skill.shortDescription}</p>
          <div className="flex flex-wrap items-center gap-4 text-white/80 text-sm">
            <span className="flex items-center gap-1"><Clock size={14} /> {skill.estimatedTime}</span>
            <span className="flex items-center gap-1"><Zap size={14} /> +{skill.xpReward} XP</span>
            <span className="flex items-center gap-1"><Users size={14} /> {formatNumber(skill.learners)} learners</span>
          </div>
        </div>

        {/* Progress ring if started */}
        {isStarted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute bottom-6 right-6"
          >
            <div className="relative size-24">
              <svg className="size-24 -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  fill="none"
                  stroke="white/20"
                  strokeWidth="6"
                />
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
            <CardTitle className="text-xl mb-4">About this skill</CardTitle>
            <div className="prose prose-invert max-w-none text-[var(--text-muted)]">
              <p className="mb-4">{skill.description}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-semibold text-[var(--text)] mb-2">What you'll learn</h4>
                  <ul className="space-y-1 text-sm">
                    {skill.objectives.map((o, i) => (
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
                    {skill.prerequisites.length > 0 ? (
                      skill.prerequisites.map((p, i) => (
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

          {/* Curriculum */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-strong rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-xl">Curriculum</CardTitle>
              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <span>{completed} / {total} lessons completed</span>
                <Progress value={completed} max={total} size={4} className="w-32" color="var(--accent)" />
              </div>
            </div>
            <div className="space-y-4">
              {skill.chapters.map((chapter, ci) => (
                <ChapterAccordion
                  key={chapter.id}
                  chapter={chapter}
                  index={ci}
                  progress={progress}
                  skillId={skill.id}
                  onToggleLesson={toggleLesson}
                />
              ))}
            </div>
          </motion.section>

          {/* Creator & Related */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-xl p-6"
          >
            <CardTitle className="text-xl mb-4">Created by</CardTitle>
            <div className="flex items-center gap-4">
              <Avatar name={skill.creator.displayName} size={56} src={skill.creator.avatarUrl} />
              <div>
                <p className="font-semibold text-[var(--text)]">{skill.creator.displayName}</p>
                <p className="text-sm text-[var(--text-muted)]">@{skill.creator.username}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-[var(--text-faint)]">
                  <span className="flex items-center gap-1"><Users size={12} /> {formatNumber(skill.creator.followers)} followers</span>
                  <span className="flex items-center gap-1"><Trophy size={12} /> {skill.creator.skillsPublished} skills</span>
                </div>
              </div>
              <div className="flex-1" />
              <Button variant="secondary" size="sm">Follow</Button>
            </div>
          </motion.section>

          {/* Related Skills */}
          {skill.relatedSkillIds.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass-strong rounded-xl p-6"
            >
              <CardTitle className="text-xl mb-4">Related skills</CardTitle>
              <div className="grid gap-3 sm:grid-cols-2">
                {skill.relatedSkillIds
                  .map((rid) => skillById(rid))
                  .filter(Boolean)
                  .map((s) => (
                    <Link
                      key={s!.id}
                      to={`/skills/${s!.id}`}
                      className="glass rounded-lg p-4 flex items-center gap-3 hover:bg-[var(--accent-soft)] transition-colors group"
                    >
                      <div
                        className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl"
                        style={{ background: s!.gradient }}
                      >
                        <span className="text-white text-lg">{s!.icon}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[var(--text)] truncate">{s!.title}</p>
                        <p className="text-xs text-[var(--text-faint)]">{s!.category} • {s!.estimatedTime}</p>
                      </div>
                      <ArrowRight size={18} className="text-[var(--text-faint)] group-hover:text-[var(--accent)] transition-colors" />
                    </Link>
                  ))}
              </div>
            </motion.section>
          )}
        </div>

        {/* Sidebar - Actions & Info */}
        <div className="space-y-6">
          {/* Primary Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-xl p-6 sticky top-24"
          >
            <div className="space-y-3">
              {isCompleted ? (
                <Button className="w-full py-3 text-lg" onClick={() => navigate(`/skills/${skill.id}/learn/${allLessons[0].id}`)}>
                  <BookOpen size={20} className="mr-2" /> Review Skill
                </Button>
              ) : isStarted ? (
                <Button className="w-full py-3 text-lg" onClick={() => nextLesson && navigate(`/skills/${skill.id}/learn/${nextLesson.id}`)}>
                  <PlayCircle size={20} className="mr-2" /> Continue: {nextLesson?.title}
                </Button>
              ) : (
                <Button className="w-full py-3 text-lg" onClick={() => navigate(`/skills/${skill.id}/learn/${allLessons[0].id}`)}>
                  <Target size={20} className="mr-2" /> Start Learning
                </Button>
              )}

              <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                <span className="flex-1 h-px bg-[var(--glass-border)]" />
                <span>or</span>
                <span className="flex-1 h-px bg-[var(--glass-border)]" />
              </div>

              <Button variant="secondary" className="w-full" onClick={() => navigate('/creator/publish/skill')}>
                <Plus size={18} className="mr-2" /> Create Similar Skill
              </Button>
            </div>

            <div className="mt-6 pt-6 border-t border-[var(--glass-border)] space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-muted)]">Total XP reward</span>
                <span className="font-semibold text-[var(--text)] flex items-center gap-1"><Zap size={14} /> {skill.xpReward}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-muted)]">Estimated time</span>
                <span className="font-semibold text-[var(--text)] flex items-center gap-1"><Clock size={14} /> {skill.estimatedTime}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-muted)]">Lessons</span>
                <span className="font-semibold text-[var(--text)]">{total}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--text-muted)]">Chapters</span>
                <span className="font-semibold text-[var(--text)]">{skill.chapters.length}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="ghost" size="sm"><Share2 size={14} className="mr-1" /> Share</Button>
              <Button variant="ghost" size="sm"><Download size={14} className="mr-1" /> Download</Button>
              <Button variant="ghost" size="sm"><Flag size={14} className="mr-1" /> Report</Button>
            </div>
          </motion.div>

          {/* Requirements */}
          {skill.requirements.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="glass-strong rounded-xl p-6"
            >
              <CardTitle className="text-lg mb-3">Requirements</CardTitle>
              <ul className="space-y-2">
                {skill.requirements.map((r, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                    <CheckCircle size={14} className="text-[var(--accent)]" />
                    {r}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}

function ChapterAccordion({
  chapter,
  index,
  progress,
  skillId,
  onToggleLesson,
}: {
  chapter: Chapter
  index: number
  progress: string[]
  skillId: string
  onToggleLesson: (skillId: string, lessonId: string) => boolean
}) {
  const [open, setOpen] = useState(true)
  const allDone = chapter.lessons.every((l) => progress.includes(l.id))
  const someDone = chapter.lessons.some((l) => progress.includes(l.id))

  return (
    <div className="glass rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-[var(--accent-soft)] transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-[var(--text-faint)]">0{index + 1}</span>
          <div>
            <h4 className="font-semibold text-[var(--text)]">{chapter.title}</h4>
            <p className="text-sm text-[var(--text-muted)]">
              {chapter.lessons.length} lessons • {chapter.lessons.filter((l) => progress.includes(l.id)).length} completed
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {someDone && !allDone && <Badge variant="subtle" className="text-xs">In Progress</Badge>}
          {allDone && <Badge variant="default" className="text-xs"><CheckCircle size={10} className="mr-1" /> Complete</Badge>}
          <ChevronDown size={18} className={cn('text-[var(--text-faint)]', open && 'rotate-180')} />
        </div>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-[var(--glass-border)] p-4 space-y-2"
        >
          {chapter.lessons.map((lesson) => (
            <LessonRow
              key={lesson.id}
              lesson={lesson}
              skillId={skillId}
              completed={progress.includes(lesson.id)}
              onToggle={onToggleLesson}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}

function LessonRow({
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
      onClick={() => { onToggle(skillId, lesson.id); window.location.href = `/skills/${skillId}/learn/${lesson.id}`; }}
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

