import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState, useRef } from 'react'
import { useAppStore } from '@/features/state/AppStore'
import { skillById } from '@/data/mock/skills'
import type { Skill, Chapter, Lesson } from '@/types'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Progress } from '@/components/ui/Progress'
import { cn } from '@/utils/cn'
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  CheckCircle,
  PlayCircle,
  Pause,
  BookOpen,
  Target,
  ArrowLeft,
  Menu,
  X,
  Maximize,
  Minimize,
  Settings,
  Flag,
  Link2,
  Github,
} from 'lucide-react'

const typeIcons: Record<string, React.ElementType> = {
  video: PlayCircle,
  reading: BookOpen,
  practice: Target,
}

export function LearningInterface() {
  const { id, lessonId } = useParams<{ id: string; lessonId: string }>()
  const navigate = useNavigate()
  const { lessonProgress, toggleLesson, addXp } = useAppStore()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [fullscreen, setFullscreen] = useState(false)
  const skill = skillById(id ?? '')

  if (!skill) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="glass-strong rounded-xl p-12 text-center">
          <p className="text-[var(--text-muted)]">Skill not found</p>
          <Button variant="secondary" className="mt-4" onClick={() => navigate('/skills')}>
            <ArrowLeft size={16} className="mr-1" /> Back to Skills
          </Button>
        </div>
      </div>
    )
  }

  const allLessons = skill.chapters.flatMap((c) => c.lessons)
  const lessonIndex = allLessons.findIndex((l) => l.id === lessonId)
  const lesson = allLessons[lessonIndex]
  const prevLesson = allLessons[lessonIndex - 1]
  const nextLesson = allLessons[lessonIndex + 1]
  const progress = lessonProgress[skill.id] ?? []
  const isCompleted = lessonId ? progress.includes(lessonId) : false
  const completedCount = progress.length
  const totalLessons = allLessons.length
  const pct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

  if (!lesson) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="glass-strong rounded-xl p-12 text-center">
          <p className="text-[var(--text-muted)]">Lesson not found</p>
          <Button variant="secondary" className="mt-4" onClick={() => navigate(`/skills/${skill.id}`)}>
            <ArrowLeft size={16} className="mr-1" /> Back to Skill
          </Button>
        </div>
      </div>
    )
  }

  const handleToggleComplete = () => {
    if (!lessonId) return
    const newlyCompleted = toggleLesson(skill.id, lessonId)
    if (newlyCompleted) {
      addXp(50, `Lesson complete: ${lesson.title}`, skill.id)
    }
  }

  return (
    <div className="relative flex h-screen overflow-hidden">
      {/* Sidebar - Curriculum */}
      <motion.aside
        initial={false}
        animate={{ x: sidebarOpen ? 0 : -320 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="fixed left-0 top-0 z-40 h-full w-80 glass-strong border-r border-[var(--glass-border)] lg:relative lg:translate-x-0"
        style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.18)' }}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--glass-border)] lg:hidden">
            <h3 className="font-semibold text-[var(--text)]">Curriculum</h3>
            <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-lg hover:bg-[var(--accent-soft)]"><X size={20} /></button>
          </div>

          {/* Progress */}
          <div className="p-4 border-b border-[var(--glass-border)] lg:hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[var(--text)]">Skill Progress</span>
              <span className="text-sm font-bold text-[var(--accent)]">{pct}%</span>
            </div>
            <Progress value={completedCount} max={totalLessons} size={6} color="var(--accent)" />
          </div>

          {/* Chapters */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {skill.chapters.map((chapter, ci) => (
              <ChapterSidebar
                key={chapter.id}
                chapter={chapter}
                chapterIndex={ci}
                lessonIndex={lessonIndex}
                progress={progress}
                allLessons={allLessons}
                onLessonClick={(lid) => {
                  navigate(`/skills/${skill.id}/learn/${lid}`)
                  setSidebarOpen(false)
                }}
              />
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-[var(--glass-border)] lg:hidden">
            <Button variant="secondary" className="w-full mb-2" onClick={() => navigate(`/skills/${skill.id}`)}>
              <ArrowLeft size={16} className="mr-1" /> Back to Skill
            </Button>
            <Button className="w-full" onClick={handleToggleComplete}>
              {isCompleted ? (
                <>
                  <CheckCircle size={16} className="mr-1" /> Mark Incomplete
                </>
              ) : (
                <>
                  <Target size={16} className="mr-1" /> Mark Complete
                </>
              )}
            </Button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Top Bar */}
        <header className="flex items-center justify-between p-4 border-b border-[var(--glass-border)] bg-[var(--glass-bg-strong)]/80 backdrop-blur-xl sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-[var(--accent-soft)]" onClick={() => setSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            <Link to={`/skills/${skill.id}`} className="p-2 rounded-lg hover:bg-[var(--accent-soft)]">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <p className="text-xs text-[var(--text-faint)]">{skill.category} • {skill.difficulty}</p>
              <h1 className="font-semibold text-[var(--text)] truncate max-w-xs">{lesson.title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg glass border border-[var(--glass-border)]">
              <span className="text-xs text-[var(--text-muted)]">Lesson</span>
              <span className="font-mono font-medium text-[var(--text)]">{lessonIndex + 1} / {totalLessons}</span>
            </div>
            <Progress value={completedCount} max={totalLessons} size={4} className="w-32 hidden sm:block" color="var(--accent)" />
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => navigate(`/skills/${skill.id}`)}><Settings size={18} /></Button>
            <Button variant="ghost" size="icon"><Flag size={18} /></Button>
          </div>
        </header>

        {/* Lesson Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={lessonId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto w-full"
            >
              <LessonContent
                lesson={lesson}
                skill={skill}
                isCompleted={isCompleted}
                onToggleComplete={handleToggleComplete}
                volume={volume}
                setVolume={setVolume}
                playbackRate={playbackRate}
                setPlaybackRate={setPlaybackRate}
                fullscreen={fullscreen}
                setFullscreen={setFullscreen}
              />
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Navigation */}
        <footer className="p-4 border-t border-[var(--glass-border)] bg-[var(--glass-bg-strong)]/80 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button
              variant="secondary"
              size="lg"
              disabled={!prevLesson}
              onClick={() => prevLesson && navigate(`/skills/${skill.id}/learn/${prevLesson.id}`)}
            >
              <ChevronLeft size={18} className="mr-2" />
              <span>Previous</span>
              {prevLesson && <span className="ml-2 truncate max-w-[200px]">{prevLesson.title}</span>}
            </Button>

            <div className="flex items-center gap-3">
              <Button
                variant={isCompleted ? 'secondary' : 'primary'}
                size="lg"
                onClick={handleToggleComplete}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle size={18} className="mr-2" />
                    Mark Incomplete
                  </>
                ) : (
                  <>
                    <Target size={18} className="mr-2" />
                    Mark Complete (+50 XP)
                  </>
                )}
              </Button>
            </div>

            <Button
              variant="secondary"
              size="lg"
              disabled={!nextLesson}
              onClick={() => nextLesson && navigate(`/skills/${skill.id}/learn/${nextLesson.id}`)}
              className="flex-row-reverse"
            >
              <span>Next</span>
              {nextLesson && <span className="mr-2 truncate max-w-[200px] text-right">{nextLesson.title}</span>}
              <ChevronRight size={18} className="ml-2" />
            </Button>
          </div>
        </footer>
      </div>
    </div>
  )
}

function ChapterSidebar({
  chapter,
  chapterIndex,
  lessonIndex,
  progress,
  allLessons,
  onLessonClick,
}: {
  chapter: Chapter
  chapterIndex: number
  lessonIndex: number
  progress: string[]
  allLessons: Lesson[]
  onLessonClick: (id: string) => void
}) {
  const [open, setOpen] = useState(true)
  const chapterLessons = chapter.lessons
  const firstLessonIndex = allLessons.findIndex((l) => l.id === chapterLessons[0]?.id)
  const completedCount = chapterLessons.filter((l) => progress.includes(l.id)).length

  return (
    <div className="glass rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-3 text-left hover:bg-[var(--accent-soft)] transition-colors"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-[var(--text-faint)]">0{chapterIndex + 1}</span>
          <div>
            <h4 className="font-medium text-[var(--text)]">{chapter.title}</h4>
            <p className="text-xs text-[var(--text-muted)]">{completedCount} / {chapterLessons.length} done</p>
          </div>
        </div>
        <ChevronDown size={16} className={cn('text-[var(--text-faint)]', open && 'rotate-180')} />
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-[var(--glass-border)] p-2 space-y-1"
        >
          {chapterLessons.map((lesson, li) => {
            const globalIndex = firstLessonIndex + li
            const completed = progress.includes(lesson.id)
            const isCurrent = globalIndex === lessonIndex
            const Icon = typeIcons[lesson.type] || BookOpen

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onLessonClick(lesson.id)}
                className={cn(
                  'w-full flex items-center gap-2 p-2 rounded-lg text-left transition-colors',
                  isCurrent
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'hover:bg-[var(--glass-bg)] text-[var(--text)]'
                )}
              >
                <div className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded"
                  style={{ background: completed ? 'var(--accent-soft)' : isCurrent ? 'var(--accent-soft)' : 'var(--glass-bg)' }}
                >
                  {completed ? (
                    <CheckCircle size={14} className="text-[var(--accent)]" />
                  ) : (
                    <Icon size={14} className={cn(isCurrent ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]')} />
                  )}
                </div>
                <div className="flex-1 min-w-0 text-sm">
                  <p className={cn('truncate font-medium', isCurrent && 'text-[var(--accent)]')}>
                    {lesson.title}
                  </p>
                  <p className="text-xs text-[var(--text-faint)] truncate capitalize">{lesson.type} • {lesson.duration}</p>
                </div>
                {completed && !isCurrent && <CheckCircle size={14} className="text-[var(--accent)]" />}
              </button>
            )
          })}
        </motion.div>
      )}
    </div>
  )
}

function LessonContent({
  lesson,
  skill,
  isCompleted,
  onToggleComplete,
  volume,
  setVolume,
  playbackRate,
  setPlaybackRate,
  fullscreen,
  setFullscreen,
}: {
  lesson: Lesson
  skill: Skill
  isCompleted: boolean
  onToggleComplete: () => void
  volume: number
  setVolume: (v: number) => void
  playbackRate: number
  setPlaybackRate: (r: number) => void
  fullscreen: boolean
  setFullscreen: (f: boolean) => void
}) {
  const Icon = typeIcons[lesson.type] || BookOpen

  return (
    <div className="glass-strong rounded-xl overflow-hidden">
      {/* Lesson Header */}
      <div className="p-6 border-b border-[var(--glass-border)]">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: skill.gradient }}
          >
            <Icon size={24} className="text-white" />
          </div>
          <div>
            <p className="text-sm text-[var(--text-muted)] capitalize">{lesson.type} lesson</p>
            <h2 className="text-xl font-bold text-[var(--text)]">{lesson.title}</h2>
          </div>
        </div>
        <p className="text-[var(--text-muted)] max-w-3xl">{lesson.description || 'No description available for this lesson.'}</p>
      </div>

      {/* Lesson Body */}
      <div className="p-6">
        {lesson.type === 'video' && (
          <VideoPlayer
            videoUrl={lesson.videoUrl}
            volume={volume}
            setVolume={setVolume}
            playbackRate={playbackRate}
            setPlaybackRate={setPlaybackRate}
            fullscreen={fullscreen}
            setFullscreen={setFullscreen}
          />
        )}

        {lesson.type === 'reading' && (
          <ReadingContent />
        )}

        {lesson.type === 'practice' && (
          <PracticeContent onComplete={onToggleComplete} isCompleted={isCompleted} />
        )}
      </div>

      {/* Notes / Resources */}
      <div className="p-6 border-t border-[var(--glass-border)] bg-[var(--glass-bg)]/50">
        <h3 className="font-semibold text-[var(--text)] mb-4">Resources & Notes</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="p-4">
            <h4 className="font-medium text-[var(--text)] mb-2">Take Notes</h4>
            <textarea
              className="w-full h-24 rounded-lg bg-[var(--bg)] border border-[var(--glass-border)] text-[var(--text)] p-3 resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              placeholder="Your private notes for this lesson..."
            />
          </Card>
          <Card className="p-4">
            <h4 className="font-medium text-[var(--text)] mb-2">Related Resources</h4>
            <ul className="space-y-2 text-sm text-[var(--text-muted)]">
              <li className="flex items-center gap-2"><BookOpen size={14} /> Documentation reference</li>
              <li className="flex items-center gap-2"><Link2 size={14} /> External guide</li>
              <li className="flex items-center gap-2"><Github size={14} /> Source code example</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}

function VideoPlayer({
  videoUrl,
  volume,
  setVolume,
  playbackRate,
  setPlaybackRate,
  fullscreen,
  setFullscreen,
}: {
  videoUrl?: string
  volume: number
  setVolume: (v: number) => void
  playbackRate: number
  setPlaybackRate: (r: number) => void
  fullscreen: boolean
  setFullscreen: (f: boolean) => void
}) {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const isYouTube = videoUrl?.includes('youtube') ?? false

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      // Could track progress here
    }
  }

  return (
    <div className="relative rounded-xl overflow-hidden bg-black">
      <div className="aspect-video relative">
        {isYouTube ? (
          <iframe
            src={videoUrl!.replace('watch?v=', 'embed/') + `?enablejsapi=1&origin=${window.location.origin}`}
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            style={{ border: 0 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <video
              ref={videoRef}
              className="absolute inset-0 w-full h-full object-cover"
              onTimeUpdate={handleTimeUpdate}
              onClick={() => setPlaying(!playing)}
              src={videoUrl || ''}
            />
            {!playing && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <button
                  onClick={() => { setPlaying(true); videoRef.current?.play(); }}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-black hover:bg-white transition-colors"
                >
                  <PlayCircle size={32} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Custom Controls - only for native video, not YouTube iframe */}
      {!isYouTube && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center gap-4">
            <button onClick={() => { setPlaying(!playing); playing ? videoRef.current?.pause() : videoRef.current?.play(); }} className="text-white p-1">
              {playing ? <Pause size={24} /> : <PlayCircle size={24} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="flex-1 h-2 appearance-none bg-white/20 rounded-full [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
            />
            <select
              value={playbackRate}
              onChange={(e) => setPlaybackRate(Number(e.target.value))}
              className="text-sm rounded bg-white/10 text-white px-2 py-1 border border-white/20"
            >
              <option value={0.5}>0.5x</option>
              <option value={0.75}>0.75x</option>
              <option value={1}>1x</option>
              <option value={1.25}>1.25x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2x</option>
            </select>
            <button onClick={() => setFullscreen(!fullscreen)} className="text-white p-1">
              {fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ReadingContent() {
  return (
    <div className="prose prose-invert max-w-none text-[var(--text-muted)] space-y-6">
      <p className="text-lg leading-relaxed">
        This is a reading lesson. In a real implementation, this would contain rich text content,
        diagrams, code examples, and interactive elements.
      </p>
      <div className="glass rounded-lg p-6 border border-[var(--glass-border)]">
        <h3 className="font-semibold text-[var(--text)] mb-4">Key Concepts</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <BookOpen size={16} />
            </span>
            <div>
              <p className="font-medium text-[var(--text)]">Concept One</p>
              <p className="text-sm text-[var(--text-muted)]">Explanation of the first key concept covered in this lesson.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <BookOpen size={16} />
            </span>
            <div>
              <p className="font-medium text-[var(--text)]">Concept Two</p>
              <p className="text-sm text-[var(--text-muted)]">Explanation of the second key concept with practical examples.</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
              <BookOpen size={16} />
            </span>
            <div>
              <p className="font-medium text-[var(--text)]">Concept Three</p>
              <p className="text-sm text-[var(--text-muted)]">The third concept tying everything together with real-world application.</p>
            </div>
          </li>
        </ul>
      </div>
      <p className="text-lg leading-relaxed">
        Continue reading to deepen your understanding. Take notes as you go and don't hesitate to
        re-read sections that feel challenging.
      </p>
    </div>
  )
}

function PracticeContent({
  onComplete,
  isCompleted,
}: {
  onComplete: () => void
  isCompleted: boolean
}) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="space-y-6">
      <div className="glass rounded-lg p-6 border border-[var(--glass-border)]">
        <h3 className="font-semibold text-[var(--text)] mb-4">Practice Exercise</h3>
        <p className="text-[var(--text-muted)] mb-6">
          Apply what you've learned by completing this hands-on exercise. Follow the instructions
          below and submit your solution when ready.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-2">Instructions</label>
            <div className="glass rounded-lg p-4 border border-[var(--glass-border)] text-[var(--text-muted)]">
              <ol className="list-decimal list-inside space-y-2">
                <li>Set up your development environment</li>
                <li>Create a new project following the patterns shown</li>
                <li>Implement the core functionality as described</li>
                <li>Test your implementation with the provided test cases</li>
                <li>Submit your solution for review</li>
              </ol>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[var(--text)] mb-2">Your Solution</label>
            <textarea
              className="w-full h-48 rounded-lg bg-[var(--bg)] border border-[var(--glass-border)] text-[var(--text)] p-4 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              placeholder="// Write your solution here..."
            />
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setSubmitted(true)} disabled={submitted || isCompleted}>
              {submitted ? 'Submitted' : 'Submit Solution'}
            </Button>
            <Button variant="ghost" onClick={onComplete} disabled={isCompleted}>
              {isCompleted ? (
                <>
                  <CheckCircle size={16} className="mr-1" /> Completed
                </>
              ) : (
                <>
                  <Target size={16} className="mr-1" /> Mark Complete
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {submitted && !isCompleted && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-lg p-4 border border-[var(--accent)] bg-[var(--accent-soft)]"
        >
          <div className="flex items-center gap-3">
            <CheckCircle size={20} className="text-[var(--accent)]" />
            <div>
              <p className="font-medium text-[var(--text)]">Solution submitted!</p>
              <p className="text-sm text-[var(--text-muted)]">Great work. Mark this lesson complete to earn 50 XP and continue.</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}

