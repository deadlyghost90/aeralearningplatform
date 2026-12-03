import { motion, AnimatePresence, useTransferProps } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectItem } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { cn } from '@/utils/cn'
import { Badge } from '@/components/ui/badge'
import {
  Folder,
  BookOpen,
  Zap,
  Palette,
  Clock,
  Users,
  CheckCircle,
} from 'lucide-react'

type ProjectPhase = 'topic' | 'lessons' | 'details' | 'publish'

export function CreatorPublish() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState<ProjectPhase>('topic')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [selectedTopic, setSelectedTopic] = useState<string>('')
  const [lessons, setLessons] = useState<{ title: string; content: string }[]>([])
  const [targetAudience, setTargetAudience] = useState<'beginners' | 'intermediate' | 'advanced'>(
    'beginners'
  )
  const [isPublished, setIsPublished] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const topics = [
    { value: 'web-dev', label: 'Web Development' },
    { value: 'data-science', label: 'Data Science' },
    { value: 'ai-ml', label: 'AI / Machine Learning' },
    { value: 'mobile', label: 'Mobile Development' },
    { value: 'design', label: 'Design' },
    { value: 'devops', label: 'DevOps' },
  ]

  const steps = [
    { key: 'topic', label: 'Topic & Title' },
    { key: 'lessons', label: 'Lessons' },
    { key: 'details', label: 'Details' },
    { key: 'publish', label: 'Publish' },
  ]

  const canProceed = (): boolean => {
    switch (phase) {
      case 'topic':
        return !!title.trim() && !!selectedTopic
      case 'lessons':
        return lessons.length > 0
      case 'details':
        return !!title.trim() && !!selectedTopic && lessons.length > 0
      case 'publish':
        return true
      default:
        return false
    }
  }

  const handleNext = () => {
    const order: ProjectPhase[] = ['topic', 'lessons', 'details', 'publish']
    const idx = order.indexOf(phase)
    if (idx < order.length - 1) setPhase(order[idx + 1])
  }

  const handleBack = () => {
    const order: ProjectPhase[] = ['topic', 'lessons', 'details', 'publish']
    const idx = order.indexOf(phase)
    if (idx > 0) setPhase(order[idx - 1])
  }

  const handlePublish = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsPublished(true)
  }

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] antialiased">
      {/* Header */}
      <header className="py-8 lg:py-12 border-b border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">
                Create a New Course
              </h1>
              <p className="mt-2 text-[var(--text-muted)]">
                Build and publish interactive learning experiences
              </p>
            </div>

            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', delay: 0.05 }}
              className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
              onClick={() => navigate('/creator/overview')}
            >
              Back to Dashboard
            </motion.button>
          </motion.div>
        </div>
      </header>

      {/* Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-[var(--text)]">Publish Journey</h2>
          <span className="text-sm text-[var(--text-muted)]">
            Step {steps.findIndex((s) => s.key === phase) + 1} of {steps.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * i }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs ${phase === step.key ? 'bg-[var(--accent)] text-white' : 'bg-[var(--glass-bg)] text-[var(--text-muted)] border border-[var(--glass-border)]'}`}>
              <span>{step.label}</span>
              {i < steps.length - 1 && (
                <div className="w-2 h-0.5 rounded-full bg-[var(--glass-border)] transition-colors"
                  style={{ background: phase === 'publish' ? 'var(--accent)' : 'var(--glass-border)' }}
                />
              )}
              </motion.div>
            ))}
        </div>

        {/* Phase-specific content */}
        {phase === 'topic' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)]"
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Topic & Title</h2>
            <p className="text-[var(--text-muted)] mb-6">
              Choose a topic and give your course a compelling title.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-2">
                  Course Title
                </label>
                <Input
                  placeholder="e.g. React Fundamentals: From Beginner to Professional"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={cn(
                    'w-full h-12 pl-4 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors',
                    'text-sm'
                  )}
                />
                {!title.trim() && (
                  <p className="mt-1 text-xs text-red-400">
                    Course title is required
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-2">
                  Select a Topic
                </label>
                <Select
                  value={selectedTopic}
                  onValueChange={setSelectedTopic}
                  className={cn(
                    'w-full rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]',
                    'text-[var(--text)]'
                  )}
                >
                  <SelectItem value="">
                    <span className="text-[var(--text-muted)]">Select a topic</span>
                  </SelectItem>
                  {topics.map((topic) => (
                    <SelectItem key={topic.value} value={topic.value}>
                      <span className="flex items-center gap-2">
                        {topic.icon}
                        <span>{topic.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </Select>
                {!selectedTopic && phase === 'topic' && (
                  <p className="mt-1 text-xs text-red-400">
                    Topic selection is required
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {phase === 'lessons' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)]"
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Lessons</h2>
            <p className="text-[var(--text-muted)] mb-6">
              Add the lessons that will make up your course. Include videos, code exercises, and quizzes.
            </p>

            <div className="space-y-4">
              {/* New Lesson Form */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <Input
                  placeholder="Lesson title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={cn(
                    'w-full h-12 pl-4 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors',
                    'text-sm'
                  )}
                />
                <Select
                  value={selectedTopic}
                  onValueChange={setSelectedTopic}
                  className={cn(
                    'w-full rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]',
                    'text-[var(--text)]'
                  )}
                >
                  <SelectItem value="">
                    <span className="text-[var(--text-muted)]">Select topic</span>
                  </SelectItem>
                  {topics.map((topic) => (
                    <SelectItem key={topic.value} value={topic.value}>
                      <span className="flex items-center gap-2">
                        {topic.icon}
                        <span>{topic.label}</span>
                      </span>
                    </SelectItem>
                  ))}
                </Select>
              </div>

              <Textarea
                placeholder="Lesson description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={cn(
                  'w-full rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] min-h-24 p-4 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors resize-y',
                  'text-sm'
                )}
              />

              {/* Lessons list */}
              {lessons.length > 0 && (
                <div className="mt-6 pt-6 border-t border-[var(--glass-border)]">
                  <h4 className="font-medium text-[var(--text)] mb-3">Your Lessons</h4>
                  <div className="space-y-3">
                    {lessons.map((lesson, i) => (
                      <motion.div
                        key={lesson.title}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * i }}
                        className="glass-strong rounded-xl p-4 border border-[var(--glass-border)]"
                      >
                        <div className="flex items-center gap-3">
                          <span className="flex-1 min-w-0 text-[var(--text)]">
                            {lesson.title}
                          </span>
                          <motion.button
                            variant="ghost"
                            size="sm"
                            className="text-[var(--text-muted)] hover:opacity-70 transition-opacity"
                            onClick={() =>
                              setLessons(
                                lessons.filter((_, index) => index !== i)
                              )
                            }
                          >
                            <X size={14} />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <motion.button
                variant="primary"
                className="w-full glass-strong rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-300"
                onClick={() => {
                  if (title.trim() && selectedTopic) {
                    setLessons((prev) => [
                      ...prev,
                      { title: title, content: description }
                    ])
                    setTitle('')
                    setDescription('')
                  }
                }}
              >
                Add Lesson <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        )}

        {phase === 'details' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)]"
          >
            <h2 className="font-semibold text-[var(--text)] mb-4">Course Details</h2>
            <p className="text-[var(--text-muted)] mb-6">
              Fill in the details that learners will see when browsing your course.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-2">
                  Target Audience
                </label>
                <Select
                  value={targetAudience}
                  onValueChange={setTargetAudience}
                  className={cn(
                    'w-full rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)]',
                    'text-[var(--text)]'
                  )}
                >
                  <SelectItem value="beginners">
                    <span className="flex items-center gap-2">
                      <Font size={16} /> Beginners
                    </span>
                  </SelectItem>
                  <SelectItem value="intermediate">
                    <span className="flex items-center gap-2">
                      <Book size={16} /> Intermediate
                    </span>
                  </SelectItem>
                  <SelectItem value="advanced">
                    <span className="flex items-center gap-2">
                      <Zap size={16} /> Advanced
                    </span>
                  </SelectItem>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--text)] mb-2">
                  Estimated Duration
                </label>
                <Input
                  type="number"
                  placeholder="e.g. 4 weeks"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={cn(
                    'w-full h-12 pl-4 pr-4 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors',
                    'text-sm'
                  )}
                />
              </div>
            </div>

            {/* Learning Objectives */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[var(--text)] mb-2">
                Learning Objectives
              </label>
              <Textarea
                placeholder="What will students achieve by the end of this course?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={cn(
                  'w-full rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] min-h-24 p-4 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus-ring-[var(--accent)]/30 transition-colors resize-y',
                  'text-sm'
                )}
              />
            </div>

            <motion.button
              variant="primary"
              className="w-full glass-strong rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300"
              onClick={() => setPhase('publish')}
            >
              Continue to Publish <ArrowRight size={14} />
            </motion.button>
          </motion.div>
        )}

        {phase === 'publish' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="min-h-screen flex items-center justify-center px-4 pb-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="glass-strong rounded-2xl p-8 lg:p-10 max-w-md w-full text-center border border-[var(--glass-border)]"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-3 mx-auto">
                  <span className="animate-spin rounded-full h-8 w-8 border-2 border-current border-t-transparent" />
                  <span>Publishing your course...</span>
                </div>
              ) : isPublished ? (
                <>
                <div className="mb-8">
                  <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-500 flex items-center justify-center mb-4">
                    <CheckCircle size={40} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-[var(--text)] mb-2">
                    Course Published!
                  </h2>
                  <p className="text-[var(--text-muted)] mb-8">
                    Your course is now live and available to learners.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setIsPublished(false)
                    setPhase('topic')
                    setTitle('')
                    setDescription('')
                    setSelectedTopic('')
                    setLessons([])
                  }}
                >
                  Create Another Course <ArrowRight size={16} />
                </Button>
                </>
              ) : (
                <div>
                  <h2 className="text-2xl font-bold text-[var(--text)] mb-4">
                    Ready to Publish?
                  </h2>
                  <p className="text-[var(--text-muted)] mb-8">
                    Review your course details before making it live.
                  </p>

                  <div className="glass-strong rounded-xl p-6 mb-6 border border-[var(--glass-border)]">
                    <h3 className="font-semibold text-[var(--text)] mb-3">Course Summary</h3>
                    <div className="space-y-3 text-[var(--text-muted)]">
                      <div>
                        <span className="font-medium text-[var(--text)]">Title:</span>
                        <span>{title || '—'}</span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--text)]">Topic:</span>
                        <span>{selectedTopic ? topics.find((t) => t.value === selectedTopic)?.label : '—'}</span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--text)]">Lessons:</span>
                        <span>{lessons.length} lesson(s)</span>
                      </div>
                      <div>
                        <span className="font-medium text-[var(--text)]">Audience:</span>
                        <span>{targetAudience}</span>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    variant="primary"
                    className="w-full glass-strong rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300"
                    onClick={() => handlePublish()}
                  >
                    Publish Course <ArrowRight size={14} />
                  </motion.button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </main>
  )
}