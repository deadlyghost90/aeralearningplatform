import { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import { Card, CardTitle, CardDescription } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import {
  ArrowLeft,
  Save,
  Send,
  Eye,
  EyeOff,
  BookOpen,
  PlayCircle,
  Wrench,
  Rocket,
} from 'lucide-react'

type Kind = 'skill' | 'tutorial' | 'tool'

const KIND: Record<Kind, { title: string; blurb: string; icon: typeof BookOpen }> = {
  skill: {
    title: 'Publish a Skill',
    blurb: 'Bundle chapters and lessons into a structured learning path.',
    icon: BookOpen,
  },
  tutorial: {
    title: 'Publish a Tutorial',
    blurb: 'Share a video tutorial with a short description.',
    icon: PlayCircle,
  },
  tool: {
    title: 'Publish a Tool',
    blurb: 'Release an open-source utility for the community.',
    icon: Wrench,
  },
}

export function CreatorPublish() {
  const { kind: rawKind } = useParams<{ kind: string }>()
  const navigate = useNavigate()
  const { addPublished } = useAppStore()

  const kind: Kind = rawKind === 'tutorial' || rawKind === 'tool' ? rawKind : 'skill'
  const meta = KIND[kind]
  const Icon = meta.icon

  const [title, setTitle] = useState('')
  const [subtitle, setSubtitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<'draft' | 'published'>('draft')
  const [tags, setTags] = useState('')

  const publish = () => {
    if (!title.trim()) return
    addPublished({
      kind,
      title: title.trim(),
      subtitle: subtitle.trim() || kind,
      status,
    })
    navigate('/creator')
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb / back */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => navigate('/creator')}>
          <ArrowLeft size={16} className="mr-1" /> Studio
        </Button>
        <span className="text-[var(--text-faint)]">/</span>
        <span className="text-sm font-medium text-[var(--text)]">{meta.title}</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-6 lg:grid-cols-[1fr_320px]"
      >
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <Icon size={20} />
              </div>
              <div>
                <CardTitle className="text-lg">{meta.title}</CardTitle>
                <CardDescription>{meta.blurb}</CardDescription>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <Field label="Title">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={`What are you ${kind === 'tool' ? 'shipping' : 'teaching'}?`}
                  className="glass w-full rounded-lg px-3.5 py-2.5 text-sm text-[var(--text)] outline-none ring-[var(--accent)] placeholder:text-[var(--text-faint)] focus:ring-2"
                />
              </Field>

              <Field label="Subtitle / Category">
                <input
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. Web Development, UI/UX, Open Source"
                  className="glass w-full rounded-lg px-3.5 py-2.5 text-sm text-[var(--text)] outline-none ring-[var(--accent)] placeholder:text-[var(--text-faint)] focus:ring-2"
                />
              </Field>

              <Field label="Description">
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  placeholder="Give learners a clear idea of what to expect."
                  className="glass w-full resize-none rounded-lg px-3.5 py-2.5 text-sm text-[var(--text)] outline-none ring-[var(--accent)] placeholder:text-[var(--text-faint)] focus:ring-2"
                />
              </Field>

              <Field label="Tags" hint="Comma separated">
                <input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="react, typescript, design"
                  className="glass w-full rounded-lg px-3.5 py-2.5 text-sm text-[var(--text)] outline-none ring-[var(--accent)] placeholder:text-[var(--text-faint)] focus:ring-2"
                />
              </Field>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <CardTitle>Visibility</CardTitle>
              <Badge variant="subtle">{status}</Badge>
            </div>
            <div className="mt-4 space-y-2">
              <VisibilityOption
                active={status === 'draft'}
                onClick={() => setStatus('draft')}
                icon={<EyeOff size={16} />}
                title="Save as draft"
                desc="Only you can see it yet."
              />
              <VisibilityOption
                active={status === 'published'}
                onClick={() => setStatus('published')}
                icon={<Eye size={16} />}
                title="Publish now"
                desc="Visible to the whole community."
              />
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <Button variant="secondary" onClick={publish} disabled={!title.trim()}>
                <Save size={16} className="mr-1" /> Save
              </Button>
              {status === 'published' ? (
                <Button onClick={publish} disabled={!title.trim()}>
                  <Rocket size={16} className="mr-1" /> Publish
                </Button>
              ) : (
                <Button onClick={() => setStatus('published')} disabled={!title.trim()}>
                  <Send size={16} className="mr-1" /> Make public
                </Button>
              )}
            </div>
          </Card>

          <Card className="p-5">
            <CardTitle>Switch content type</CardTitle>
            <div className="mt-3 space-y-2">
              {(['skill', 'tutorial', 'tool'] as const)
                .filter((k) => k !== kind)
                .map((k) => {
                  const M = KIND[k]
                  const KIcon = M.icon
                  return (
                    <Link
                      key={k}
                      to={`/creator/publish/${k}`}
                      className="glass flex items-center gap-3 rounded-lg p-3 hover:bg-[var(--accent-soft)]"
                    >
                      <KIcon size={16} className="text-[var(--text-faint)]" />
                      <span className="text-sm text-[var(--text)]">
                        {M.title.replace('Publish a ', '')}
                      </span>
                    </Link>
                  )
                })}
            </div>
          </Card>
        </div>
      </motion.div>
    </div>
  )
}

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-sm font-medium text-[var(--text)]">{label}</span>
        {hint && <span className="text-xs text-[var(--text-faint)]">{hint}</span>}
      </div>
      {children}
    </label>
  )
}

function VisibilityOption({
  active,
  onClick,
  icon,
  title,
  desc,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  title: string
  desc: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="glass w-full rounded-lg p-3 text-left transition-colors hover:bg-[var(--accent-soft)]"
      style={active ? { outline: '2px solid var(--accent)', outlineOffset: 1 } : undefined}
    >
      <div className="flex items-center gap-2 text-[var(--accent)]">
        {icon}
        <span className="text-sm font-medium text-[var(--text)]">{title}</span>
      </div>
      <p className="mt-1 pl-6 text-xs text-[var(--text-muted)]">{desc}</p>
    </button>
  )
}
