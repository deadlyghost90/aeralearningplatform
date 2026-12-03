import { motion } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { tutorialById } from '@/data/mock/tutorials'
import { skillById } from '@/data/mock/skills'
import { CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle,
  Clock,
  ExternalLink,
  Eye,
  PlayCircle,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react'

export function TutorialView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const tutorial = tutorialById(id ?? '')
  const {
    savedTutorials,
    watchedTutorials,
    toggleSavedTutorial,
    markTutorialWatched,
  } = useAppStore()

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

  const saved = savedTutorials.includes(tutorial.id)
  const watched = watchedTutorials.includes(tutorial.id)
  const relatedSkills = tutorial.relatedSkillIds
    .map((skillId) => skillById(skillId))
    .filter((skill) => Boolean(skill))

  const handleWatched = () => markTutorialWatched(tutorial.id)

  return (
    <main className="min-h-screen space-y-6 bg-[var(--bg)] text-[var(--text)]">
      <section className="relative overflow-hidden rounded-2xl glass-strong p-6 lg:p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/30 via-violet-600/20 to-transparent" />
        <div className="relative">
          <Button variant="ghost" size="sm" onClick={() => navigate('/tutorials')} className="mb-6">
            <ArrowLeft size={16} className="mr-2" /> All tutorials
          </Button>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {tutorial.featured && <Badge variant="default"><Star size={12} className="mr-1" /> Featured</Badge>}
            {tutorial.trending && <Badge variant="outline"><TrendingUp size={12} className="mr-1" /> Trending</Badge>}
            <Badge variant="subtle">{tutorial.difficulty}</Badge>
            <Badge variant="subtle">{tutorial.category}</Badge>
          </div>
          <h1 className="max-w-4xl text-3xl font-bold lg:text-4xl">{tutorial.title}</h1>
          <p className="mt-3 max-w-3xl text-[var(--text-muted)]">{tutorial.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-[var(--text-muted)]">
            <span className="flex items-center gap-1"><Clock size={15} /> {tutorial.duration}</span>
            <span className="flex items-center gap-1"><Eye size={15} /> {formatNumber(tutorial.views)} views</span>
            <span>Published {timeAgo(tutorial.publishedAt)}</span>
          </div>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section className="glass-strong rounded-2xl p-6">
            <CardTitle className="mb-4 text-xl">Watch this tutorial</CardTitle>
            <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] p-8 text-center">
              <PlayCircle size={48} className="text-[var(--accent)]" />
              <p className="max-w-xl text-sm text-[var(--text-muted)]">
                This lesson is hosted by {tutorial.provider === 'unknown' ? 'an external video provider' : tutorial.provider}. Open the original video to watch it.
              </p>
              <a
                href={tutorial.videoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={handleWatched}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 font-medium text-white transition-opacity hover:opacity-90"
              >
                Watch original video <ExternalLink size={16} />
              </a>
            </div>
          </section>

          <section className="glass-strong rounded-2xl p-6">
            <CardTitle className="mb-4 text-xl">About this tutorial</CardTitle>
            <p className="text-sm leading-7 text-[var(--text-muted)]">{tutorial.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {tutorial.tags.map((tag) => <Badge key={tag} variant="subtle">{tag}</Badge>)}
            </div>
          </section>

          {relatedSkills.length > 0 && (
            <section className="glass-strong rounded-2xl p-6">
              <CardTitle className="mb-4 text-xl">Related learning paths</CardTitle>
              <div className="grid gap-3 sm:grid-cols-2">
                {relatedSkills.map((skill) => skill && (
                  <Link
                    key={skill.id}
                    to={`/skills/${skill.id}`}
                    className="glass flex items-center justify-between gap-3 rounded-xl p-4 transition-colors hover:bg-[var(--accent-soft)]"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium">{skill.title}</p>
                      <p className="mt-1 text-xs text-[var(--text-muted)]">{skill.difficulty} · {skill.estimatedTime}</p>
                    </div>
                    <ArrowRight size={18} className="shrink-0 text-[var(--accent)]" />
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6">
          <section className="glass-strong rounded-2xl p-6">
            <h2 className="mb-4 font-semibold">Your tutorial library</h2>
            <Button
              variant="secondary"
              className="w-full"
              onClick={() => toggleSavedTutorial(tutorial.id)}
            >
              {saved ? <BookmarkCheck size={16} className="mr-2" /> : <Bookmark size={16} className="mr-2" />}
              {saved ? 'Saved to library' : 'Save tutorial'}
            </Button>
            <div className="mt-3 flex items-center gap-2 text-sm text-[var(--text-muted)]">
              {watched ? <CheckCircle size={16} className="text-emerald-500" /> : <PlayCircle size={16} />}
              {watched ? 'Marked as watched' : 'Not watched yet'}
            </div>
            {!watched && (
              <Button className="mt-4 w-full" onClick={handleWatched}>
                Mark as watched
              </Button>
            )}
          </section>

          <section className="glass-strong rounded-2xl p-6">
            <h2 className="mb-4 font-semibold">Created by</h2>
            <div className="flex items-center gap-3">
              <Avatar name={tutorial.creator.displayName} size={48} src={tutorial.creator.avatarUrl} />
              <div className="min-w-0">
                <p className="truncate font-medium">{tutorial.creator.displayName}</p>
                <p className="truncate text-xs text-[var(--text-muted)]">@{tutorial.creator.username}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><p className="text-[var(--text-muted)]">Followers</p><p className="font-semibold">{formatNumber(tutorial.creator.followers)}</p></div>
              <div><p className="text-[var(--text-muted)]">Published</p><p className="font-semibold">{tutorial.creator.tutorialsPublished} tutorials</p></div>
            </div>
          </section>

          <section className="glass-strong rounded-2xl p-6">
            <h2 className="mb-3 font-semibold">Tutorial details</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2"><span className="text-[var(--text-muted)]">Duration</span><span>{tutorial.duration}</span></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[var(--text-muted)]">Difficulty</span><span>{tutorial.difficulty}</span></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[var(--text-muted)]">Views</span><span>{formatNumber(tutorial.views)}</span></div>
              <div className="flex items-center justify-between gap-2"><span className="text-[var(--text-muted)]">Status</span><span>{watched ? 'Watched' : 'In your queue'}</span></div>
            </div>
          </section>
        </aside>
      </div>
    </main>
  )
}
