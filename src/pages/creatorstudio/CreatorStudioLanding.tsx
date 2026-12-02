import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'
import {
  BookOpen,
  FileText,
  PlayCircle,
  Users,
  BarChart3,
  Globe,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Layout,
  Image as ImageIcon,
  FileQuestion,
  ShieldCheck,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Layout,
    title: 'Course Builder',
    desc: 'Build structured learning experiences with an intuitive curriculum editor. Drag-and-drop modules, organize lessons, and craft content that resonates.',
  },
  {
    icon: FileText,
    title: 'Rich Lesson Editor',
    desc: 'Create engaging lessons with rich text, embedded videos, code snippets, images, and downloadable resources—all in one powerful editor.',
  },
  {
    icon: PlayCircle,
    title: 'Media Management',
    desc: 'Upload and organize your media assets in a dedicated library. Search, filter, and reuse your content across multiple courses effortlessly.',
  },
  {
    icon: FileQuestion,
    title: 'Assessment Builder',
    desc: 'Create meaningful evaluations with multiple choice, true/false, and short answer questions. Provide feedback and track learner performance.',
  },
  {
    icon: BarChart3,
    title: 'Creator Analytics',
    desc: 'Understand how your content performs with detailed insights into learner progress, engagement metrics, and course completion rates.',
  },
  {
    icon: Globe,
    title: 'Publish & Share',
    desc: 'Publish your courses and share them with learners worldwide. Control visibility, manage editions, and update content seamlessly.',
  },
] as const

const STATS = [
  { value: '12+', label: 'Skill Categories' },
  { value: '100+', label: 'Video Tutorials' },
  { value: '5K+', label: 'Active Learners' },
  { value: '98%', label: 'Satisfaction Rate' },
] as const

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Create Your Account',
    desc: 'Sign up for Creator Studio and set up your creator profile with expertise areas and bio.',
  },
  {
    num: '02',
    title: 'Build Your Course',
    desc: 'Use the intuitive course builder to create modules, lessons, and assessments. Add media and resources freely.',
  },
  {
    num: '03',
    title: 'Publish & Grow',
    desc: 'Review, publish, and share your course. Track learner progress and iterate based on feedback.',
  },
] as const

const FAQS = [
  {
    question: 'What can I create with Creator Studio?',
    answer: 'You can build comprehensive courses with multiple modules, lessons with rich content, multimedia embeds, downloadable resources, and assessments. Create complete learning experiences from beginner to advanced topics.',
  },
  {
    question: 'Is there a cost to create courses?',
    answer: 'Creator Studio is free to use for course creation. You can publish courses and grow your audience without any fees. Our focus is on empowering educators and subject matter experts.',
  },
  {
    question: 'How do I manage my students?',
    answer: 'Access the Learner Management dashboard to see all students enrolled in your courses. View their progress, completion status, and recent activity. Filter by course or search individual learners.',
  },
  {
    question: 'Can I collaborate with other creators?',
    answer: 'Yes! Creator Studio supports collaboration features. Invite co-creators to contribute to your courses, share responsibilities, and work together on educational content.',
  },
] as const

// Mock data for interactive demo
const DEMO_COURSE = {
  title: 'JavaScript Fundamentals',
  description: 'Master JavaScript from basics to advanced concepts with hands-on projects.',
  modules: [
    {
      id: 'm1',
      title: 'Getting Started',
      lessons: ['Introduction to JavaScript', 'Variables & Types', 'Operators'],
    },
    {
      id: 'm2',
      title: 'Control Flow',
      lessons: ['Conditionals', 'Loops', 'Error Handling'],
    },
    {
      id: 'm3',
      title: 'Functions',
      lessons: ['Function Basics', 'Scope & Closures', 'Arrow Functions'],
    },
  ],
}

export function CreatorStudioLanding() {
  const navigate = useNavigate()
  const [expandedModule, setExpandedModule] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full bg-violet-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      {/* Navigation */}
      <nav className="border-b border-[var(--glass-border)] bg-[var(--bg)]/80 backdrop-blur-md fixed top-0 left-0 right-0 z-40">
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600" />
              <span className="relative text-white font-bold text-lg tracking-tight">C</span>
            </div>
            <span className="font-semibold text-[var(--text)]">
              Aera{' '}
              <span className="text-emerald-500">Creator Studio</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
              Sign In
            </Button>
            <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
              Start Creating
            </Button>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed nav */}
      <div className="h-16" />

      {/* Hero Section */}
      <section className="pt-20 pb-16 lg:pt-32 lg:pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Hero Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-medium px-3 py-1.5 mb-6"
              >
                <Sparkles size={12} />
                New Product Launch
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight"
              >
                Your Knowledge
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">
                  Deserves a Better
                </span>
                <br />
                Classroom.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg lg:text-base text-[var(--text-muted)] max-w-xl mb-8 leading-relaxed"
              >
                Create structured learning experiences, build engaging courses, manage educational
                content, and turn your expertise into meaningful learning. Everything you need in
                one powerful platform.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                <Button
                  variant="primary"
                  size="lg"
                  className="gap-2 bg-emerald-600 hover:bg-emerald-700 border-emerald-600"
                  onClick={() => navigate('/register')}
                >
                  Start Creating
                  <ChevronRight size={16} />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Explore Creator Studio
                </Button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-sm text-[var(--text-faint)] mt-4"
              >
                Free to start • No credit card required • Advanced features available
              </motion.p>
            </div>

            {/* Hero Visual - Course Editor Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="glass-strong rounded-2xl border border-[var(--glass-border)] shadow-2xl overflow-hidden">
                {/* Window Chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--glass-border)] bg-[var(--glass-bg)]/50">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                    <div className="w-3 h-3 rounded-full bg-green-400/70" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-[var(--text-faint)]">course-builder.creators.aera.io</span>
                  </div>
                </div>

                {/* Editor Interface */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[var(--text-muted)]">Course Title</label>
                    <div className="glass rounded-lg px-3 py-2 text-sm text-[var(--text)] font-medium">
                      {DEMO_COURSE.title}
                    </div>
                  </div>

                  {/* Modules */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-medium text-[var(--text-muted)]">Modules</label>
                      <button className="text-xs text-emerald-500 hover:underline flex items-center gap-1">
                        <CheckCircle2 size={12} /> Add Module
                      </button>
                    </div>

                    {DEMO_COURSE.modules.map((mod, idx) => (
                      <div key={mod.id} className="glass rounded-lg overflow-hidden">
                        <button
                          onClick={() => setExpandedModule(expandedModule === idx ? null : idx)}
                          className="w-full flex items-center justify-between p-3 text-left"
                        >
                          <span className="text-sm font-medium text-[var(--text)]">{mod.title}</span>
                          <ChevronRight
                            size={14}
                            className={cn(
                              'text-[var(--text-faint)] transition-transform',
                              expandedModule === idx && 'rotate-90'
                            )}
                          />
                        </button>
                        {expandedModule === idx && (
                          <div className="border-t border-[var(--glass-border)] p-3 space-y-2 bg-[var(--glass-bg)]/30">
                            {mod.lessons.map((lesson, lIdx) => (
                              <div
                                key={lIdx}
                                className="flex items-center gap-2 text-xs text-[var(--text-muted)]"
                              >
                                <PlayCircle size={12} className="text-emerald-500" />
                                {lesson}
                              </div>
                            ))}
                            <button className="text-xs text-emerald-500 hover:underline flex items-center gap-1 pt-1">
                              + Add Lesson
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Preview
                    </Button>
                    <Button variant="primary" size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700 border-emerald-600">
                      Publish
                    </Button>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <div className="absolute -bottom-4 -left-4 glass-strong rounded-xl p-4 border border-[var(--glass-border)] shadow-xl hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <Users size={18} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">1,240 Learners</p>
                    <p className="text-xs text-[var(--text-muted)]">+12% this month</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 glass-strong rounded-xl p-4 border border-[var(--glass-border)] shadow-xl hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <BarChart3 size={18} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text)]">94% Completion</p>
                    <p className="text-xs text-[var(--text-muted)]">Rate of success</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-[var(--glass-border)] bg-[var(--bg-accent-1)]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl lg:text-4xl font-bold text-emerald-500">{stat.value}</p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium px-3 py-1.5">
              <Sparkles size={14} />
              Powerful Features
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-6">
              Everything You Need to Create Exceptional Courses
            </h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
              From lesson authoring to learner analytics, Creator Studio provides all the tools you need to build and manage professional learning experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)] hover:border-emerald-500/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:bg-emerald-500/20 transition-colors">
                  <feature.icon size={24} className="text-emerald-500" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text)] mb-3">{feature.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 lg:py-32 bg-[var(--bg-accent-1)]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium px-3 py-1.5"
              >
                <Layout size={14} />
                Intuitive Course Builder
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-6"
              >
                Build Courses That
                <br />
                <span className="text-emerald-500">Actually Engage</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-[var(--text-muted)] mb-8 leading-relaxed"
              >
                Our drag-and-drop curriculum builder makes it easy to organize your content into
                logical modules and lessons. Add rich media, assessments, and resources to create
                immersive learning experiences.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-4"
              >
                {[
                  'Intuitive module & lesson organization',
                  'Rich text editor with media support',
                  'Automated quizzes and assignments',
                  'Version control & content preview',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                    <span className="text-[var(--text)] text-sm">{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="glass-strong rounded-2xl border border-[var(--glass-border)] p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-semibold text-[var(--text)]">{DEMO_COURSE.title}</h3>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">{DEMO_COURSE.description}</p>
                  </div>
                  <Badge variant="default">Draft</Badge>
                </div>

                {/* Module Preview */}
                <div className="space-y-3">
                  {DEMO_COURSE.modules.slice(0, 2).map((mod) => (
                    <div key={mod.id} className="rounded-xl border border-[var(--glass-border)] overflow-hidden">
                      <div className="flex items-center justify-between px-4 py-3 bg-[var(--glass-bg)]/50">
                        <span className="text-sm font-medium text-[var(--text)]">{mod.title}</span>
                        <span className="text-xs text-[var(--text-faint)]">{mod.lessons.length} lessons</span>
                      </div>
                      <div className="px-4 py-2 space-y-1.5">
                        {mod.lessons.slice(0, 2).map((lesson, lIdx) => (
                          <div key={lIdx} className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                            <PlayCircle size={12} className="text-emerald-500" />
                            {lesson}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" size="sm" className="w-full mt-4">
                  View Full Curriculum
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Organization Preview */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/10 text-blue-500 text-xs font-medium px-3 py-1.5">
              <BookOpen size={14} />
              Content Organization
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-6">
              Organize Your Knowledge Effortlessly
            </h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
              Structure your courses with modules, lessons, and sub-sections. Keep everything
              organized and easy to navigate for your learners.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Layout,
                title: 'Curriculum Structure',
                desc: 'Build hierarchical courses with modules, lessons, and sub-topics for clear learning paths.',
                color: 'emerald',
              },
              {
                icon: ImageIcon,
                title: 'Media Library',
                desc: 'Upload images, videos, PDFs, and more. Reuse assets across your courses with easy search.',
                color: 'blue',
              },
              {
                icon: FileQuestion,
                title: 'Assessments',
                desc: 'Create quizzes, exams, and assignments to test understanding and reinforce learning.',
                color: 'violet',
              },
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)]"
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-6',
                  card.color === 'emerald' && 'bg-emerald-500/10',
                  card.color === 'blue' && 'bg-blue-500/10',
                  card.color === 'violet' && 'bg-violet-500/10',
                )}>
                  <card.icon
                    size={24}
                    className={cn(
                      card.color === 'emerald' && 'text-emerald-500',
                      card.color === 'blue' && 'text-blue-500',
                      card.color === 'violet' && 'text-violet-500',
                    )}
                  />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text)] mb-3">{card.title}</h3>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Analytics Preview */}
      <section className="py-20 lg:py-32 bg-[var(--bg-accent-1)]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="glass-strong rounded-2xl border border-[var(--glass-border)] p-6 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-semibold text-[var(--text)]">Course Performance</h3>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5">Last 30 days</p>
                  </div>
                  <Badge variant="success">+24%</Badge>
                </div>

                {/* Fake chart bars */}
                <div className="flex items-end justify-between gap-2 h-32 mb-4">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-emerald-500 to-teal-400 rounded-t opacity-80 hover:opacity-100 transition-opacity"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--glass-border)]">
                  <div>
                    <p className="text-2xl font-bold text-emerald-500">1,240</p>
                    <p className="text-xs text-[var(--text-muted)]">Total Enrollments</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-500">89%</p>
                    <p className="text-xs text-[var(--text-muted)]">Completion Rate</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-violet-500">4.8</p>
                    <p className="text-xs text-[var(--text-muted)]">Avg Rating</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="order-1 lg:order-2">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 rounded-full bg-violet-500/10 text-violet-500 text-xs font-medium px-3 py-1.5"
              >
                <BarChart3 size={14} />
                Creator Analytics
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-6"
              >
                Understand Your
                <br />
                <span className="text-violet-500">Audience</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-[var(--text-muted)] mb-8 leading-relaxed"
              >
                Gain insights into learner behavior, track course performance, and optimize your
                content with detailed analytics. Make data-driven decisions to improve engagement.
              </motion.p>
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="space-y-3"
              >
                {[
                  'Learner growth trends over time',
                  'Course completion rates & drop-offs',
                  'Engagement metrics by lesson',
                  'Revenue tracking (coming soon)',
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-violet-500 shrink-0" />
                    <span className="text-[var(--text)] text-sm">{item}</span>
                  </li>
                ))}
              </motion.ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium px-3 py-1.5">
              Simple Process
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text)] mt-4 mb-6">
              Get Started in Minutes
            </h2>
            <p className="text-[var(--text-muted)] max-w-2xl mx-auto">
              From sign-up to publishing your first course—follow these simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-emerald-500/30 to-transparent z-0" />
                )}
                <div className="glass-strong rounded-2xl p-8 border border-[var(--glass-border)] relative z-10">
                  <span className="text-4xl font-bold text-emerald-500/30">{step.num}</span>
                  <h3 className="text-xl font-semibold text-[var(--text)] mt-3 mb-3">{step.title}</h3>
                  <p className="text-[var(--text-muted)] text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-32 bg-[var(--bg-accent-1)]/30">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-[var(--text)] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-[var(--text-muted)]">
              Everything you need to know about Creator Studio.
            </p>
          </motion.div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} {...faq} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-[var(--text)] mb-6">
              Start Building Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-400">
                Learning Experience
              </span>
            </h2>
            <p className="text-lg text-[var(--text-muted)] mb-8 max-w-2xl mx-auto">
              Join thousands of creators who are transforming how knowledge is shared.
              Your expertise deserves a better classroom.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="primary"
                size="lg"
                className="gap-2 bg-emerald-600 hover:bg-emerald-700 border-emerald-600"
                onClick={() => navigate('/register')}
              >
                Start Creating — It's Free
                <ChevronRight size={16} />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/login')}
              >
                Already have an account?
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[var(--glass-border)] bg-[var(--bg)]/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden shadow-lg">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-600" />
                  <span className="relative text-white font-bold text-lg tracking-tight">C</span>
                </div>
                <span className="font-semibold text-[var(--text)]">
                  Aera <span className="text-emerald-500">Creator Studio</span>
                </span>
              </div>
              <p className="text-[var(--text-muted)] text-sm max-w-xs leading-relaxed">
                Empowering educators and subject matter experts to create exceptional learning
                experiences with modern tools.
              </p>
            </div>

            <div>
              <h4 className="font-medium text-[var(--text)] mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-emerald-500 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Pricing</a></li>
                <li><a href="#demo" className="hover:text-emerald-500 transition-colors">Demo</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Roadmap</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-[var(--text)] mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-emerald-500 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-emerald-500 transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[var(--glass-border)] flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[var(--text-muted)]">
              2026 Aera Learning Platform • All rights reserved
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[var(--text-muted)] hover:text-emerald-500 transition-colors" aria-label="Twitter">
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="text-[var(--text-muted)] hover:text-emerald-500 transition-colors" aria-label="LinkedIn">
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.02-3.037-1.852-3.037-1.853 0-2.136 1.41-2.136 2.879v5.727H9.164V9.5h3.407v1.563h.046c.476-.903 1.641-1.86 3.388-1.86 3.622 0 4.291 2.385 4.291 5.488v5.772zM5.337 7.434a2.113 2.113 0 1 1 0 4.227 2.113 2.113 0 0 1 0-4.228zm-1.77 7.135h3.541v-7.135H3.566v7.135zM21.44 2H2.56C1.7 2 1 2.7 1 3.587v16.826C1 21.3 1.7 22 2.56 22h18.88c.86 0 1.56-.7 1.56-1.587V3.587C23 2.7 22.3 2 21.44 2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState<boolean>(false)
  return (
    <div className="glass-strong rounded-xl border border-[var(--glass-border)] overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left"
      >
        <span className="font-medium text-[var(--text)]">{question}</span>
        <ChevronRight
          size={18}
          className={cn('text-[var(--text-faint)] transition-transform', open && 'rotate-90')}
        />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--glass-border)] pt-4">
          {answer}
        </div>
      )}
    </div>
  )
}

function Badge({ children, variant }: { children: React.ReactNode; variant: 'default' | 'success' | 'warning' | 'error' | 'subtle' }) {
  const styles = {
    default: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    success: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    error: 'bg-red-500/10 text-red-500 border-red-500/20',
    subtle: 'bg-[var(--glass-bg)] text-[var(--text-muted)] border-[var(--glass-border)]',
  }
  return (
    <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full border', styles[variant])}>
      {children}
    </span>
  )
}
