import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import { useAppStore } from '@/features/state/AppStore'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { formatNumber, timeAgo } from '@/utils/format'
import { toEmbedSrc } from '@/utils/video'
import { TUTORIALS, tutorialById } from '@/data/mock/tutorials'
import type { VideoTutorial } from '@/types'
import { MOCK_USERS } from '@/data/mock/users'
import {
  ArrowLeft,
  PlayCircle,
  Pause,
  Clock,
  Eye,
  Bookmark,
  BookmarkCheck,
  Share2,
  MoreHorizontal,
  ChevronDown,
  ChevronUp,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Send,
  Maximize,
  Minimize,
  Star,
  ExternalLink,
} from 'lucide-react'

export function TutorialView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { currentUser, savedTutorials, toggleSavedTutorial } = useAppStore()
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

  const embedUrl = toEmbedSrc(tutorial.videoUrl)
  const isBookmarked = savedTutorials.includes(tutorial.id)

  const [isPlaying, setIsPlaying] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [commentText, setCommentText] = useState('')
  const videoRef = useRef<HTMLIFrameElement>(null)
  const playerContainerRef = useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll({ target: playerContainerRef, offset: ['start start', 'end start'] })
  const stickyProgress = useTransform(scrollY, [0, 300], [0, 100])

  useEffect(() => {
    const handleScroll = () => {
      // Could track watch progress here
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handlePlayPause = () => setIsPlaying(!isPlaying)
  const handleFullscreen = () => {
    if (!document.fullscreenElement && playerContainerRef.current) {
      playerContainerRef.current.requestFullscreen()
      setFullscreen(true)
    } else if (document.fullscreenElement) {
      document.exitFullscreen()
      setFullscreen(false)
    }
  }

  const handleAddComment = () => {
    if (!commentText.trim()) return
    // In a real app, this would call an API
    setCommentText('')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: tutorial.title,
        text: tutorial.description,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
    }
  }

  const relatedTutorials = TUTORIALS
    .filter(t => t.id !== tutorial.id && (t.category === tutorial.category || t.tags.some(tag => tutorial.tags.includes(tag))))
    .slice(0, 6)

  return (
    <div className="space-y-6">
      {/* Sticky Progress Bar */}
      <motion.div
        className="fixed top-16 left-0 right-0 z-40 h-1 pointer-events-none"
        style={{ opacity: stickyProgress }}
      >
        <motion.div
          className="h-full"
          style={{ background: 'var(--accent)', width: '65%' }}
          initial={{ width: 0 }}
          animate={{ width: '65%' }}
        />
      </motion.div>

      {/* Video Player Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        ref={playerContainerRef}
        className="relative"
      >
        <div className="aspect-video rounded-xl overflow-hidden" style={{ background: 'var(--glass-bg)' }}>
          {embedUrl ? (
            <iframe
              ref={videoRef}
              src={`${embedUrl}${embedUrl.includes('?') ? '&' : '?'}autoplay=0&controls=1&modestbranding=1&rel=0&enablejsapi=1`}
              title={tutorial.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center glass">
              <div className="text-center">
                <ExternalLink className="mx-auto text-[var(--text-faint)] mb-3" size={48} />
                <p className="text-[var(--text-muted)]">Video player not available for this provider</p>
                <Button className="mt-4" onClick={() => window.open(tutorial.videoUrl, '_blank')}>
                  <ExternalLink size={16} className="mr-1" /> Watch on Source
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Video Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="subtle" className="capitalize">{tutorial.difficulty}</Badge>
                <Badge variant="subtle">{tutorial.category}</Badge>
                {tutorial.featured && <Badge variant="default"><Star size={10} className="mr-1" /> Featured</Badge>}
                {tutorial.trending && <Badge variant="default"><Star size={10} className="mr-1" /> Trending</Badge>}
              </div>
              <h1 className="text-xl font-bold text-white mb-1 truncate">{tutorial.title}</h1>
              <div className="flex items-center gap-4 text-white/80 text-sm">
                <span className="flex items-center gap-1"><Eye size={14} /> {formatNumber(tutorial.views)} views</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {tutorial.duration}</span>
                <span className="flex items-center gap-1">{timeAgo(tutorial.publishedAt)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="p-2" onClick={() => toggleSavedTutorial(tutorial.id)} aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark'}>
                {isBookmarked ? <BookmarkCheck size={20} className="text-yellow-400" /> : <Bookmark size={20} />}
              </Button>
              <Button variant="ghost" size="sm" className="p-2" onClick={handleShare} aria-label="Share">
                <Share2 size={20} />
              </Button>
              <Button variant="ghost" size="sm" className="p-2" onClick={handleFullscreen} aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen'}>
                {fullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          {/* Description & Actions */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-xl p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar name={tutorial.creator.displayName} size={40} src={tutorial.creator.avatarUrl} ring />
                  <div>
                    <p className="font-semibold text-[var(--text)]">{tutorial.creator.displayName}</p>
                    <p className="text-sm text-[var(--text-muted)]">@{tutorial.creator.username} · {tutorial.creator.tutorialsPublished} tutorials</p>
                  </div>
                  <Button variant="secondary" size="sm" className="ml-auto shrink-0">Follow</Button>
                </div>

                <div className="prose prose-invert max-w-none text-[var(--text-muted)]">
                  <p className="mb-4">{tutorial.description}</p>

                  <div className="grid gap-4 sm:grid-cols-2 mb-4">
                    <div>
                      <h4 className="font-semibold text-[var(--text)] mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {tutorial.tags.map((tag, i) => (
                          <Badge key={i} variant="subtle" className="cursor-pointer hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">
                            #{tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-[var(--text)] mb-2">Related Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {tutorial.relatedSkillIds.slice(0, 4).map((skillId, i) => (
                          <Badge key={i} variant="subtle" className="cursor-pointer hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">
                            {skillId}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <Button onClick={handlePlayPause} className="flex-1 sm:flex-none" style={{ background: 'var(--accent)' }}>
                  {isPlaying ? <Pause size={18} className="mr-1" /> : <PlayCircle size={18} className="mr-1" />}
                  {isPlaying ? 'Pause' : 'Play'}
                </Button>
                <Button variant="secondary" onClick={() => { /* toggle like */ }}>
                  <ThumbsUp size={18} className="mr-1" />
                  <span className="hidden sm:inline">Like</span>
                </Button>
                <Button variant="ghost" onClick={() => { /* dislike */ }}>
                  <ThumbsDown size={18} />
                </Button>
                <Button variant="ghost" onClick={handleShare}>
                  <Share2 size={18} />
                </Button>
              </div>
            </div>
          </motion.section>

          {/* Comments Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-strong rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-[var(--text)]">Comments</h2>
              <Button variant="ghost" size="sm" onClick={() => setShowComments(!showComments)}>
                {showComments ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </Button>
            </div>

            <AnimatePresence>
              {showComments && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4"
                >
                  {/* Add Comment */}
                  <div className="flex gap-3">
                    <Avatar name={currentUser.displayName} size={36} src={currentUser.avatarUrl} />
                    <div className="flex-1">
                      <textarea
                        value={commentText}
                        onChange={e => setCommentText(e.target.value)}
                        placeholder="Add a comment..."
                        className="w-full px-4 py-3 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none min-h-[80px]"
                        rows={3}
                      />
                      <div className="flex items-center justify-end gap-2 mt-2">
                        <Button variant="ghost" size="sm">Cancel</Button>
                        <Button onClick={handleAddComment} disabled={!commentText.trim()}>
                          <Send size={16} className="mr-1" /> Comment
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Comments List */}
                  <div className="space-y-4">
                    {tutorial.creator.id === 'u1' ? (
                      <CommentItem
                        author={MOCK_USERS[2]}
                        content="This tutorial helped me understand the concept perfectly. The visual examples were particularly clear."
                        postedAt="2 days ago"
                        likes={12}
                        replies={2}
                      />
                    ) : null}
                    {tutorial.creator.id === 'u2' ? (
                      <CommentItem
                        author={MOCK_USERS[4]}
                        content="Great explanation! Could you make a follow-up on advanced patterns?"
                        postedAt="1 week ago"
                        likes={8}
                        replies={1}
                      />
                    ) : null}
                    <div className="text-center py-4 text-[var(--text-muted)]">
                      <p>No more comments yet. Be the first to comment!</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Related Tutorials */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-xl p-6"
          >
            <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Related tutorials</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTutorials.map((t, i) => (
                <RelatedTutorialCard key={t.id} tutorial={t} index={i} />
              ))}
            </div>
          </motion.section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Up Next */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-xl p-6 sticky top-24"
          >
            <h3 className="text-lg font-semibold text-[var(--text)] mb-4">Up next</h3>
            <div className="space-y-3">
              {relatedTutorials.slice(0, 5).map((t) => (
                <UpNextItem key={t.id} tutorial={t} />
              ))}
            </div>
          </motion.div>

          {/* Creator Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-strong rounded-xl p-6"
          >
            <div className="flex items-center gap-4">
              <Avatar name={tutorial.creator.displayName} size={56} src={tutorial.creator.avatarUrl} />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[var(--text)]">{tutorial.creator.displayName}</p>
                <p className="text-sm text-[var(--text-muted)]">@{tutorial.creator.username}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {tutorial.creator.social.map((s, i) => (
                    <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--text-muted)] hover:text-[var(--accent)] flex items-center gap-1">
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-[var(--text)]">{formatNumber(tutorial.creator.tutorialViews)}</p>
                <p className="text-xs text-[var(--text-faint)]">Views</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--text)]">{formatNumber(tutorial.creator.followers)}</p>
                <p className="text-xs text-[var(--text-faint)]">Followers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[var(--text)]">{tutorial.creator.tutorialsPublished}</p>
                <p className="text-xs text-[var(--text-faint)]">Tutorials</p>
              </div>
            </div>
            <Button variant="secondary" className="w-full mt-4">Follow</Button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

function CommentItem({ author, content, postedAt, likes, replies }: { author: typeof MOCK_USERS[0]; content: string; postedAt: string; likes: number; replies: number }) {
  return (
    <div className="flex gap-3">
      <Avatar name={author.displayName} size={32} src={author.avatarUrl} />
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <p className="font-medium text-[var(--text)]">{author.displayName}</p>
          <span className="text-xs text-[var(--text-faint)]">@{author.username}</span>
          <span className="text-xs text-[var(--text-faint)]">·</span>
          <time className="text-xs text-[var(--text-faint)]">{postedAt}</time>
        </div>
        <p className="text-[var(--text-muted)]">{content}</p>
        <div className="flex items-center gap-4 mt-2">
          <Button variant="ghost" size="sm" className="p-1 h-auto gap-1">
            <ThumbsUp size={14} /> {likes}
          </Button>
          <Button variant="ghost" size="sm" className="p-1 h-auto gap-1">
            <MessageSquare size={14} /> {replies} replies
          </Button>
          <Button variant="ghost" size="sm" className="p-1 h-auto">
            <MoreHorizontal size={14} />
          </Button>
        </div>
      </div>
    </div>
  )
}

function RelatedTutorialCard({ tutorial, index }: { tutorial: VideoTutorial; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }}
      className="glass rounded-xl overflow-hidden group hover:shadow-[var(--shadow-lg)] transition-shadow cursor-pointer"
      onClick={() => { window.location.href = `/tutorials/${tutorial.id}`; }}
    >
      <div className="relative aspect-video overflow-hidden" style={{ background: 'var(--glass-bg)' }}>
        {tutorial.thumbnailUrl ? (
          <img src={tutorial.thumbnailUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <PlayCircle size={48} className="text-[var(--text-faint)]" />
          </div>
        )}
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
          {tutorial.duration}
        </span>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center gap-1 flex-wrap">
          <Badge variant="subtle" className="capitalize text-xs">{tutorial.difficulty}</Badge>
          <Badge variant="subtle" className="text-xs">{tutorial.category}</Badge>
        </div>
        <h4 className="font-medium text-[var(--text)] line-clamp-2 group-hover:text-[var(--accent)] transition-colors text-sm">
          {tutorial.title}
        </h4>
        <p className="text-xs text-[var(--text-faint)] flex items-center gap-1">
          <Eye size={10} /> {formatNumber(tutorial.views)} views
        </p>
      </div>
    </motion.div>
  )
}

function UpNextItem({ tutorial }: { tutorial: VideoTutorial }) {
  return (
    <button
      type="button"
      onClick={() => { window.location.href = `/tutorials/${tutorial.id}`; }}
      className="w-full flex gap-3 p-2 rounded-lg hover:bg-[var(--accent-soft)] transition-colors text-left"
    >
      <div className="relative flex-shrink-0 w-24 aspect-video rounded-lg overflow-hidden" style={{ background: 'var(--glass-bg)' }}>
        {tutorial.thumbnailUrl ? (
          <img src={tutorial.thumbnailUrl} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <PlayCircle size={24} className="text-[var(--text-faint)]" />
          </div>
        )}
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[10px] px-1 py-0.5 rounded">
          {tutorial.duration}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm text-[var(--text)] truncate">{tutorial.title}</p>
        <p className="text-xs text-[var(--text-faint)]">{tutorial.creator.displayName}</p>
      </div>
    </button>
  )
}