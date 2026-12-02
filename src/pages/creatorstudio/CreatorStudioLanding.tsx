import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { SKILLS } from '@/data/mock/skills'
import { CURRENT_USER } from '@/data/mock/users'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  Palette,
  Folder,
  BarChart3,
  Users,
  Award,
  Clock,
  Rocket,
} from 'lucide-react'

export function CreatorStudioLanding() {
  const { skillsCreated, totalXP, streak } = useAppStore()
  const navigate = useNavigate()

  const userCreatedSkills = SKILLS.filter((s) =>
    CURRENT_USER.skillsCompleted.includes(s.id)
  )

  const trendingTopics = [
    { label: 'Web Development', progress: 85 },
    { label: 'Data Science', progress: 67 },
    { label: 'AI/ML', progress: 42 },
    { label: 'Mobile Development', progress: 53 },
  ]

  const recentProjects = [
    {
      id: '1',
      title: 'Personal Portfolio Website',
      description: 'A modern, responsive portfolio built with React and TypeScript',
      progress: 78,
      xpEarned: 520,
      icon: 'Code',
      gradient: 'from-indigo-500 to-violet-500',
    },
    {
      id: '2',
      title: 'AI Chatbot Assistant',
      description: 'Built an intelligent chatbot using OpenAI API and Node.js',
      progress: 62,
      xpEarned: 380,
      icon: 'Zap',
      gradient: 'from-purple-500 to-fuchsia-500',
    },
    {
      id: '3',
      title: 'E-commerce Dashboard',
      description: 'Full-stack analytics dashboard for tracking sales and users',
      progress: 45,
      xpEarned: 290,
      icon: 'Folder',
      gradient: 'from-amber-500 to-orange-500',
    },
  ]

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
                Creator Studio
              </h1>
              <p className="mt-2 text-[var(--text-muted)]">
                Build, publish, and grow your learning content
              </p>
            </div>

            <div className="flex items-center gap-3">
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
                onClick={() => navigate('/creator/publish')}
              >
                Create First Project
              </motion.button>
              <motion.button
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.05 }}
                className="glass-strong rounded-xl px-4 py-2 text-sm font-medium transition-all duration-300"
                onClick={() => navigate('/creator/dashboard')}
              >
                Dashboard <ArrowRight size={14} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.1 }}
          className="glass-strong rounded-2xl p-8 lg:p-10 border border-[var(--glass-border)] relative overflow-hidden"
        >
          {/* Decorative gradient background */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-violet-500/10 to-purple-500/10 pointer-events-none"
          />
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              Turn Your Expertise Into
            </h2>
            <p className="text-2xl lg:text-3xl text-[var(--text-muted)] mb-8 max-w-xl">
              Create and publish interactive learning experiences that engage students
              and help them master new skills.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                variant="primary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.15 }}
                className="glass-strong rounded-xl px-6 py-3 text-lg font-medium transition-all duration-300"
                onClick={() => navigate('/creator/publish')}
              >
                Create Your First Project
              </motion.button>

              <motion.button
                variant="secondary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="glass-strong rounded-xl px-6 py-3 text-lg font-medium transition-all duration-300 hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                onClick={() => navigate('/creator/dashboard')}
              >
                View Dashboard <ArrowRight size={14} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {/* Projects Created Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Projects Created</p>
                <p className="mt-1 text-3xl font-extrabold text-[var(--text)]">
                  {skillsCreated}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Folder className="text-xl" />
              </div>
            </div>
          </motion.div>

          {/* Total XP Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Total XP Earned</p>
                <p className="mt-1 text-3xl font-extrabold text-[var(--text)]">
                  {formatNumber(totalXP)}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Star className="text-amber-400 text-xl" />
              </div>
            </div>
          </motion.div>

          {/* Streak Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Learning Streak</p>
                <p className="mt-1 text-3xl font-extrabold text-[var(--text)]">
                  {streak} days
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Flame className="text-orange-400 text-xl" />
              </div>
            </div>
          </motion.div>

          {/* Tutorials Published Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25, delay: 0.05 }}
            className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[var(--text-muted)] text-sm">Tutorials Published</p>
                <p className="mt-1 text-3xl font-extrabold text-[var(--text)]">
                  {Math.floor(skillsCreated / 3)}
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <BookOpen className="text-green-400 text-xl" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Trending Topics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-[var(--text)]">Trending Topics</h2>
            <motion.button
              variant="ghost"
              size="sm"
              className="text-[var(--text-muted)] hover:opacity-70 transition-opacity"
              onClick={() => navigate('/creator/publish')}
            >
              Browse all topics <ArrowRight size={14} />
            </motion.button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {trendingTopics.map((topic, i) => (
              <motion.div
                key={topic.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * i }}
                className="glass-strong rounded-xl p-5 border border-[var(--glass-border)] hover:border-[var(--accent)]/30 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg ${topic.gradient}`}
                  >
                    {topic.icon}
                  </span>
                  <div>
                    <h4 className="font-medium text-[var(--text)]">
                      {topic.label}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)]">
                      {topic.progress}% mastery
                    </p>
                  </div>
                </div>

                <Progress
                  value={topic.progress}
                  max={100}
                  size={6}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-[var(--text-muted)] mt-2">
                  <span>{topic.progress}%</span>
                  <span>unlocked</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </section>

      {/* Recently Published Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.15 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-[var(--text)]">Recent Projects</h2>
            <motion.button
              variant="ghost"
              size="sm"
              className="text-[var(--text-muted)] hover:opacity-70 transition-opacity"
              onClick={() => navigate('/creator/publish')}
            >
              View all projects <ArrowRight size={14} />
            </motion.button>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {recentProjects.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 * i }}
                className="glass-strong rounded-2xl overflow-hidden group"
                onClick={() => window.location.href = `/creator/project/${project.id}`}
              >
                <div className="relative h-48">
                  <div
                    className="absolute inset-0 bg-gradient-to-br {project.gradient}"
                  />
                  <span className="absolute top-3 left-3 text-xs font-medium bg-[var(--bg)] text-[var(--accent)] rounded px-2 py-0.5">
                    {project.progress}%
                  </span>
                </div>

                <div className="p-5">
                  <h4 className="font-semibold text-[var(--text)] line-clamp-2">
                    {project.title}
                  </h4>
                  <p className="text-sm text-[var(--text-muted)] line-clamp-2 mb-3">
                    {project.description}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> Estimated 2 weeks
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={12} /> {project.xpEarned} XP
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>
      </section>

      {/* Getting Started Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
          className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)]"
        >
          <h3 className="font-semibold text-[var(--text)] mb-4">Get Started</h3>
          <p className="text-[var(--text-muted)] mb-6">
            Create your first learning experience in minutes. Choose a topic, add
            interactive lessons, and publish for your learners.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-[var(--text)] mb-3">1. Choose a Topic</h4>
              <ul className="space-y-2 text-[var(--text-muted)]">
                <li>Web Development</li>
                <li>Data Science</li>
                <li>AI/ML</li>
                <li>Mobile Development</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-[var(--text)] mb-3">2. Add Lessons</h4>
              <ul className="space-y-2 text-[var(--text-muted)]">
                <li>Video tutorials</li>
                <li>Interactive coding</li>
                <li>Quizzes & assessments</li>
                <li>Downloadable resources</li>
              </ul>
            </div>
          </div>

          <motion.button
            variant="primary"
            className="mt-6 w-full glass-strong rounded-xl px-6 py-3 text-lg font-medium transition-all duration-300"
            onClick={() => navigate('/creator/publish')}
          >
            Start Creating <ArrowRight size={14} />
          </motion.button>
        </motion.div>
      </section>
    </main>
  )
}