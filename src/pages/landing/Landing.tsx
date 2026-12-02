import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { cn } from '@/utils/cn'
import { BookOpen, Trophy, Users, PlayCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

// Read theme preference directly from CSS custom properties — no Context needed
function getThemePreference(): 'dark' | 'light' {
  const stored = typeof window !== 'undefined' && localStorage.getItem('aera.theme')
  if (stored) return stored === 'dark' ? 'dark' : 'light'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const THEME = getThemePreference()

export function Landing() {
  const navigate = useNavigate()

  // Static stats
  const xp = 4820
  const streak = 14
  const skillsCompleted = 4
  const level = 7

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <nav className="border-b border-[var(--glass-border)] bg-[var(--bg)]/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-40 hidden sm:block">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600" />
              <span className="relative text-white font-bold text-lg tracking-tight">A</span>
            </div>
            <span className="font-semibold text-[var(--text)]">Aera Learning</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
              Sign In
            </Button>
            <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-48 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_520px] gap-12 items-center">
            {/* Hero Text */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-medium px-3 py-1.5"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                New platform launch
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight mt-4"
              >
                Learn Anything.<br />
                Master Everything.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg lg:text-base text-[var(--text-muted)] max-w-2xl mb-8 leading-relaxed"
              >
                A comprehensive learning platform with 12+ skill paths, 100+ tutorials,
                and a vibrant community. Build your knowledge from beginner to expert
                with hands-on projects and progressive challenges.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                <Button variant="primary" size="lg" onClick={() => navigate('/register')}>
                  Start Learning — It's Free
                </Button>
                <Button variant="secondary" size="lg" onClick={() => navigate('/login')}>
                  Sign In Instead
                </Button>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-sm text-[var(--text-faint)] mt-4"
              >
                No credit card required · Join {skillsCompleted}+ learners already mastering new skills
              </motion.p>
            </div>

            {/* Hero Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative lg:mt-0"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <div
                  className={cn(
                    'absolute inset-0',
                    THEME === 'dark'
                      ? 'bg-gradient-to-br from-indigo-600/30 via-violet-600/30 to-purple-600/30'
                      : 'bg-gradient-to-br from-indigo-200/60 via-violet-200/60 to-purple-200/60'
                  )}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle size={80} className="text-[var(--accent)] opacity-80" />
                </div>
                {/* Floating cards */}
                <div className="absolute top-6 left-6 glass-strong rounded-xl px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Trophy size={16} className="text-[var(--accent)]" />
                    <span className="font-semibold text-[var(--text)]">XP Earned</span>
                    <span className="text-[var(--text-muted)]">{xp.toLocaleString()}</span>
                  </div>
                </div>
                <div className="absolute bottom-6 right-6 glass-strong rounded-xl px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-[var(--accent)]" />
                    <span className="font-semibold text-[var(--text)]">Community</span>
                    <span className="text-[var(--text-muted)]">Active</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section className="py-20 bg-[var(--bg-accent-1)]/30 dark:bg-[var(--bg-accent-2)]/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-medium px-3 py-1.5">
              <BookOpen size={14} />
              Feature-rich platform
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-6">
              Built for Learners
            </h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
              Everything you need to master new skills, track progress, and connect with a community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Structured Skills',
                desc: '12+ carefully crafted skill paths with progressive lessons, from beginner to advanced. Learn through hands-on projects.',
              },
              {
                icon: PlayCircle,
                title: 'Video Tutorials',
                desc: '100+ concise tutorials across all skill levels. Quick deep-dives into key concepts with industry professionals.',
              },
              {
                icon: Trophy,
                title: 'Gamified XP',
                desc: 'Earn XP, level up, and compete on the leaderboard. Track your streak, unlock achievements, and stay motivated.',
              },
              {
                icon: Users,
                title: 'Community',
                desc: 'Connect with fellow learners, share progress, ask questions, and collaborate on projects in our vibrant community.',
              },
              {
                icon: ({ className }: { className?: string }) => (
                  <svg className={cn(className, 'size-7')} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                ),
                title: 'Project-Based',
                desc: 'Learn by doing. Every lesson includes practical exercises and real-world projects to build your portfolio.',
              },
              {
                icon: ({ className }: { className?: string }) => (
                  <svg className={cn(className, 'size-7')} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                  </svg>
                ),
                title: 'Progress Tracking',
                desc: 'Visualize your learning journey with detailed analytics, progress bars, and milestone celebrations.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-8 text-center border border-[var(--glass-border)] hover:border-[var(--accent)]/50 transition-colors duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-6 flex items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-semibold text-[var(--text)] mb-3">{feature.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-[1fr_520px] gap-12 items-center">
            {/* Steps */}
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-medium px-3 py-1.5"
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Step-by-step mastery
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-8"
              >
                How It Works
              </motion.h2>
              <div className="space-y-6">
                {[
                  { num: '01', title: 'Create Your Account', desc: 'Sign up for free and tell us what you want to learn.' },
                  { num: '02', title: 'Learn at Your Pace', desc: 'Work through lessons at your own speed. Track progress and earn XP.' },
                  { num: '03', title: 'Apply & Master', desc: 'Build real projects, solve challenges, and demonstrate your skills.' },
                ].map((step, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <span className="text-2xl font-bold text-[var(--accent)]">{step.num}</span>
                    <div>
                      <h4 className="font-semibold text-[var(--text)]">{step.title}</h4>
                      <p className="text-[var(--text-muted)] text-sm mt-1">{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <Button size="lg" onClick={() => navigate('/register')}>Get Started Free</Button>
              </motion.div>
            </div>

            {/* Stats visualization */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="glass-strong rounded-2xl p-6 border border-[var(--glass-border)]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[var(--text-muted)] text-sm">Your Progress</span>
                  <span className="text-[var(--accent)] font-semibold">Level {level}</span>
                </div>
                <div className="h-3 bg-[var(--bg-accent-2)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 rounded-full"
                    style={{ width: `${Math.min(100, (xp % 1000) / 10)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs text-[var(--text-faint)]">
                  <span>{xp.toLocaleString()} XP</span>
                  <span>Next: {(level + 1) * 1000} XP</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-strong rounded-xl p-6 text-center border border-[var(--glass-border)]">
                  <p className="text-3xl font-bold text-[var(--accent)]">{streak}</p>
                  <p className="text-[var(--text-muted)] text-sm">Day Streak</p>
                </div>
                <div className="glass-strong rounded-xl p-6 text-center border border-[var(--glass-border)]">
                  <p className="text-3xl font-bold text-[var(--accent)]">{skillsCompleted}</p>
                  <p className="text-[var(--text-muted)] text-sm">Skills Done</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Community Preview */}
      <section className="py-20 bg-[var(--bg-accent-1)]/30 dark:bg-[var(--bg-accent-2)]/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-medium px-3 py-1.5">
              <Users size={14} />
              Active Community
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-6">
              Learn Together
            </h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
              Connect with learners worldwide, share insights, and grow together.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Alex Chen', topic: 'React Advanced Patterns', replies: 24 },
              { name: 'Sarah Kim', topic: 'TypeScript Tips & Tricks', replies: 18 },
              { name: 'Marcus Johnson', topic: 'Building REST APIs', replies: 31 },
            ].map((user, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-xl p-6 border border-[var(--glass-border)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-medium text-[var(--text)] text-sm">{user.name}</p>
                    <p className="text-xs text-[var(--text-faint)]">{user.topic}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                    {user.replies} replies
                  </span>
                  <span className="flex items-center gap-1">
                    <svg className="size-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                    {12 + i * 3} likes
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-[var(--bg)] via-[var(--bg-accent-1)]/50 to-[var(--bg)]/80">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-[var(--text)] mb-6"
          >
            Start Learning Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-[var(--text-muted)] mb-8 max-w-2xl mx-auto"
          >
            Join thousands of learners building their future. No credit card required.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <Button variant="primary" size="lg" onClick={() => navigate('/register')}>
              Get Started Free
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/login')}>
              Already have an account? Sign In
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[var(--bg)]/80 backdrop-blur-sm border-t border-[var(--glass-border)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600" />
                  <span className="relative text-white font-bold text-lg tracking-tight">A</span>
                </div>
                <span className="font-semibold text-[var(--text)]">Aera Learning</span>
              </div>
              <p className="text-[var(--text-muted)] text-sm max-w-xs">
                Empowering learners worldwide with practical, skill-based education.
              </p>
            </div>

            <div>
              <h4 className="font-medium text-[var(--text)] mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => navigate('/register')} className="hover:text-[var(--accent)] transition-colors">Sign Up Free</button></li>
                <li><a href="#features" className="hover:text-[var(--accent)] transition-colors">Features</a></li>
                <li><a href="#community" className="hover:text-[var(--accent)] transition-colors">Community</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-[var(--text)] mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-[var(--accent)] transition-colors">About</a></li>
                <li><a href="#" className="hover:text-[var(--accent)] transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-[var(--accent)] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[var(--glass-border)] flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              2026 Aera Learning Platform • All rights reserved
            </p>
            <div className="flex gap-4">
              <a
                href="https://twitter.com/aeralearning"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                aria-label="Twitter"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com/company/aeralearning"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.02-3.037-1.852-3.037-1.853 0-2.136 1.41-2.136 2.879v5.727H9.164V9.5h3.407v1.563h.046c.476-.903 1.641-1.86 3.388-1.86 3.622 0 4.291 2.385 4.291 5.488v5.772zM5.337 7.434a2.113 2.113 0 1 1 0 4.227 2.113 2.113 0 0 1 0-4.228zm-1.77 7.135h3.541v-7.135H3.566v7.135zM21.44 2H2.56C1.7 2 1 2.7 1 3.587v16.826C1 21.3 1.7 22 2.56 22h18.88c.86 0 1.56-.7 1.56-1.587V3.587C23 2.7 22.3 2 21.44 2z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
