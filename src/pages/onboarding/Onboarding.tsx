import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/features/auth/AuthContext'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import { Check, ChevronRight, Flame, BookOpen, Users, Trophy, X } from 'lucide-react'

const INTERESTS = [
  { id: 'programming', label: 'Programming', icon: '💻' },
  { id: 'design', label: 'Design', icon: '🎨' },
  { id: 'data-science', label: 'Data Science', icon: '📊' },
  { id: 'ai-ml', label: 'AI / ML', icon: '🤖' },
  { id: 'webdev', label: 'Web Development', icon: '🌐' },
  { id: 'mobile', label: 'Mobile Dev', icon: '📱' },
  { id: 'devops', label: 'DevOps', icon: '⚙️' },
] as const

const LEVEL_OPTIONS = [
  { id: 'beginner', label: 'Beginner', desc: 'Just getting started' },
  { id: 'intermediate', label: 'Intermediate', desc: 'Some experience' },
  { id: 'advanced', label: 'Advanced', desc: 'Proficient & growing' },
] as const

type Step = 'interests' | 'level' | 'goals' | 'complete'

const STEPS: { key: Step; label: string; icon: typeof BookOpen }[] = [
  { key: 'interests', label: 'Interests', icon: Users },
  { key: 'level', label: 'Level', icon: BookOpen },
  { key: 'goals', label: 'Goals', icon: Trophy },
  { key: 'complete', label: 'Done', icon: Check },
]

const GOAL_OPTIONS = [
  { id: 'career', label: 'Career growth', desc: 'Advance in my field' },
  { id: 'side-project', label: 'Side projects', desc: 'Build things on my own' },
  { id: 'fundamentals', label: 'Fundamentals', desc: 'Strengthen my foundations' },
  { id: 'community', label: 'Community', desc: 'Learn with others' },
] as const

export function Onboarding() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>('interests')
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [selectedLevel, setSelectedLevel] = useState<string>('')
  const [selectedGoal, setSelectedGoal] = useState<string>('')

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const canProceed = () => {
    switch (step) {
      case 'interests': return selectedInterests.length > 0
      case 'level': return !!selectedLevel
      case 'goals': return !!selectedGoal
      default: return false
    }
  }

  const handleNext = () => {
    const order: Step[] = ['interests', 'level', 'goals', 'complete']
    const idx = order.indexOf(step)
    if (idx < order.length - 1) setStep(order[idx + 1])
  }

  const handleFinish = () => {
    localStorage.setItem(
      'aera.onboarding',
      JSON.stringify({ interests: selectedInterests, level: selectedLevel, goal: selectedGoal, completedAt: new Date().toISOString() })
    )
    navigate('/app/overview', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex items-center justify-center py-12">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[var(--accent)]/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[var(--accent)]/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className="relative w-full max-w-md"
      >
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            {STEPS.filter((s) => s.key !== 'complete').map((s, i) => {
              const stepOrder: Step[] = ['interests', 'level', 'goals']
              const si = stepOrder.indexOf(s.key)
              const isActive = stepOrder[si] === step
              const isDone = stepOrder.indexOf(step) > si
              return (
                <div key={s.key} className="flex items-center gap-2">
                  <div
                    className={cn(
                      'flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300',
                      isActive
                        ? 'bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent)]/30'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-[var(--glass-bg)] text-[var(--text-faint)]'
                    )}
                  >
                    {isDone && <Check size={12} />}
                    {!isDone && <s.icon size={12} />}
                    {s.label}
                  </div>
                  {i < 2 && (
                    <div className={cn(
                      'w-8 h-0.5 rounded-full transition-colors duration-300',
                      stepOrder.indexOf(step) > si ? 'bg-emerald-500/50' : 'bg-[var(--glass-border)]'
                    )} />
                  )}
                </div>
              )
            })}
          </div>
          <div className="h-1.5 bg-[var(--glass-bg)] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--accent)] to-violet-600 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${((['interests', 'level', 'goals'].indexOf(step) + 1) / 3) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
          className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)] shadow-lg"
        >
          <AnimatePresence mode="wait">
            {/* Step: Interests */}
            {step === 'interests' && (
              <motion.div
                key="interests"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
              >
                <h2 className="text-2xl font-bold text-[var(--text)] mb-1">What are you interested in?</h2>
                <p className="text-[var(--text-muted)] mb-6">Pick at least one area you want to learn about</p>
                <div className="grid grid-cols-2 gap-3">
                  {INTERESTS.map((item) => {
                    const selected = selectedInterests.includes(item.id)
                    return (
                      <button
                        key={item.id}
                        onClick={() => toggleInterest(item.id)}
                        className={cn(
                          'flex items-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 text-left',
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'border-[var(--glass-border)] bg-transparent hover:border-[var(--accent)]/40'
                        )}
                      >
                        <span className="text-2xl">{item.icon}</span>
                        <span className={cn('text-sm font-medium', selected ? 'text-[var(--accent)]' : 'text-[var(--text)]')}>
                          {item.label}
                        </span>
                        {selected && <Check size={16} className="ml-auto text-[var(--accent)]" />}
                      </button>
                    )
                  })}
                </div>
                <div className="mt-6 flex justify-end">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    Continue <ChevronRight size={16} />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step: Level */}
            {step === 'level' && (
              <motion.div
                key="level"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
              >
                <h2 className="text-2xl font-bold text-[var(--text)] mb-1">What's your level?</h2>
                <p className="text-[var(--text-muted)] mb-6">This helps us tailor the content to you</p>
                <div className="space-y-3">
                  {LEVEL_OPTIONS.map((opt) => {
                    const selected = selectedLevel === opt.id
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedLevel(opt.id)}
                        className={cn(
                          'w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left',
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'border-[var(--glass-border)] bg-transparent hover:border-[var(--accent)]/40'
                        )}
                      >
                        <div className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-xl',
                          selected ? 'bg-[var(--accent)] text-white' : 'bg-[var(--glass-bg)] text-[var(--text-muted)]'
                        )}>
                          <BookOpen size={20} />
                        </div>
                        <div className="flex-1">
                          <p className={cn('font-semibold', selected ? 'text-[var(--accent)]' : 'text-[var(--text)]')}>
                            {opt.label}
                          </p>
                          <p className="text-sm text-[var(--text-muted)]">{opt.desc}</p>
                        </div>
                        {selected && <Check size={18} className="text-[var(--accent)]" />}
                      </button>
                    )
                  })}
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep('interests')}>Back</Button>
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    Continue <ChevronRight size={16} />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step: Goals */}
            {step === 'goals' && (
              <motion.div
                key="goals"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
              >
                <h2 className="text-2xl font-bold text-[var(--text)] mb-1">What's your main goal?</h2>
                <p className="text-[var(--text-muted)] mb-6">We'll personalize your learning path accordingly</p>
                <div className="space-y-3">
                  {GOAL_OPTIONS.map((opt) => {
                    const selected = selectedGoal === opt.id
                    return (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedGoal(opt.id)}
                        className={cn(
                          'w-full p-4 rounded-xl border-2 transition-all duration-200 text-left',
                          selected
                            ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'border-[var(--glass-border)] bg-transparent hover:border-[var(--accent)]/40'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <p className={cn('font-semibold', selected ? 'text-[var(--accent)]' : 'text-[var(--text)]')}>
                            {opt.label}
                          </p>
                          {selected && <Check size={18} className="text-[var(--accent)]" />}
                        </div>
                        <p className="text-sm text-[var(--text-muted)] mt-1">{opt.desc}</p>
                      </button>
                    )
                  })}
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep('level')}>Back</Button>
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="gap-2"
                  >
                    Complete Setup <Check size={16} />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step: Complete */}
            {step === 'complete' && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                className="text-center py-4"
              >
                <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-[var(--accent)] to-violet-600 flex items-center justify-center mb-6 shadow-lg shadow-[var(--accent)]/30">
                  <Check size={40} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-[var(--text)] mb-2">You're all set, {user?.displayName}!</h2>
                <p className="text-[var(--text-muted)] mb-8 max-w-sm mx-auto">
                  Your personalized learning dashboard is ready. Let's start mastering new skills together.
                </p>
                <Button variant="primary" size="lg" className="gap-2" onClick={handleFinish}>
                  Go to Dashboard <ChevronRight size={16} />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  )
}