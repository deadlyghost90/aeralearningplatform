import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppStore } from '@/features/state/AppStore'
import type { CommunityPost, AppNotification } from '@/types'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Modal } from '@/components/ui/Modal'
import { Dropdown } from '@/components/ui/Dropdown'
import { cn } from '@/utils/cn'
import { formatNumber, timeAgo } from '@/utils/format'
import {
  Heart,
  MessageSquare,
  Share2,
  MoreHorizontal,
  ChevronDown,
  Bookmark,
  Flag,
  Users,
  RotateCcw,
  Filter,
  Plus,
  Bell,
  Hash,
  AtSign,
  Trophy,
  Zap,
  BookOpen,
  PlayCircle,
} from 'lucide-react'

type Tab = 'all' | 'following' | 'trending'
type Sort = 'new' | 'top' | 'hot'

export function CommunityFeed() {
  const {
    posts,
    currentUser,
    togglePostLike,
    addComment,
    notifications,
    markNotificationRead,
  } = useAppStore()
  const navigate = useNavigate()
  const params = useParams<{ id: string }>()
  const [tab, setTab] = useState<Tab>('all')
  const [sort, setSort] = useState<Sort>('new')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newPostContent, setNewPostContent] = useState('')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyContent, setReplyContent] = useState('')
  const [expandedPost, setExpandedPost] = useState<string | null>(null)
  const [showNotifications, setShowNotifications] = useState(false)

  // Single-post view
  const isSinglePost = !!params.id
  const singlePost = isSinglePost ? posts.find((p) => p.id === params.id) : undefined

  const filteredPosts = useMemo(() => {
    let list: CommunityPost[] = posts
    if (tab === 'following') {
      list = list.filter((p) => p.author.id !== currentUser.id)
    }
    list = [...list]
    if (tab === 'trending' || sort === 'top') {
      list.sort((a, b) => b.likes - a.likes)
    } else if (sort === 'hot') {
      list.sort(
        (a, b) =>
          (b.likes + b.comments.length * 3) / (Date.now() - new Date(b.postedAt).getTime() + 1) -
          (a.likes + a.comments.length * 3) / (Date.now() - new Date(a.postedAt).getTime() + 1)
      )
    } else {
      list.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
    }
    return list
  }, [tab, sort, posts, currentUser.id])

  const unreadCount = notifications.filter((n) => !n.read).length

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return
    setNewPostContent('')
    setShowCreateModal(false)
  }

  const handleAddComment = (postId: string) => {
    if (!replyContent.trim()) return
    addComment(postId, replyContent)
    setReplyContent('')
    setReplyingTo(null)
  }

  useEffect(() => {
    document.title = `${filteredPosts.length} posts - Aera Learning`
  }, [filteredPosts.length])

  if (isSinglePost && singlePost) {
    return (
      <SinglePostView
        post={singlePost}
        onAddComment={handleAddComment}
        replyContent={replyContent}
        setReplyContent={setReplyContent}
        replyingTo={replyingTo}
        onReplySubmit={() => handleAddComment(singlePost.id)}
        currentUser={currentUser}
      />
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 250, damping: 25 }}
        className="border-b border-[var(--glass-border)] bg-[var(--bg)]/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50"
      >
        <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-violet-500 to-purple-600" />
              <span className="relative text-white font-bold text-xl tracking-tight">A</span>
            </div>
            <span className="font-semibold text-[var(--text)]">Aera Learning</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={() => setShowNotifications(true)}>
              <Bell size={18} className="mr-1" />
              Notifications
              {unreadCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 text-xs bg-[var(--accent)] text-white rounded-full">
                  {unreadCount}
                </span>
              )}
            </Button>
            <Button onClick={() => setShowCreateModal(true)}>
              <Plus size={18} className="mr-1" />
              Create Post
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="pt-20 pb-12">
        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, type: 'spring', stiffness: 250, damping: 25 }}
          className="glass-strong rounded-xl p-1.5 mb-6"
        >
          <div className="flex gap-1" role="tablist">
            {(['all', 'following', 'trending'] as const).map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  'flex flex-1 items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  tab === t
                    ? 'bg-[var(--accent)] text-white shadow-lg'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--glass-bg)]'
                )}
              >
                {t === 'all' && <Users size={16} />}
                {t === 'following' && <Heart size={16} />}
                {t === 'trending' && <RotateCcw size={16} />}
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Sort */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 250, damping: 25 }}
          className="flex items-center justify-between"
        >
          <p className="text-sm text-[var(--text-muted)]">
            {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
          </p>
          <Dropdown
            trigger={
              <Button variant="ghost" size="sm" className="gap-1">
                <Filter size={14} />
                <span>{sort === 'new' ? 'Newest' : sort === 'top' ? 'Top' : 'Hot'}</span>
                <ChevronDown size={12} />
              </Button>
            }
            items={[
              { label: 'Newest', onClick: () => setSort('new') },
              { label: 'Top', onClick: () => setSort('top') },
              { label: 'Hot', onClick: () => setSort('hot') },
            ]}
            align="end"
          />
        </motion.div>

        {/* Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 250, damping: 25 }}
          className="space-y-4"
        >
          {filteredPosts.map((post, i) => (
            <PostCard
              key={post.id}
              post={post}
              index={i}
              onNavigate={() => navigate(`/community/post/${post.id}`)}
              onLike={() => togglePostLike(post.id)}
              onComment={() => setReplyingTo(replyingTo === post.id ? null : post.id)}
              onShare={() => {
                try {
                  navigator.share?.({ text: post.content.slice(0, 100) })
                } catch {
                  /* ignore */
                }
              }}
              onBookmark={() => {}}
              onReport={() => {}}
              replyingTo={replyingTo}
              replyContent={replyContent}
              setReplyContent={setReplyContent}
              onReplySubmit={() => handleAddComment(post.id)}
              expanded={expandedPost === post.id}
              onToggleExpand={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
              currentUser={currentUser}
            />
          ))}

          {filteredPosts.length === 0 && (
            <div className="glass-strong rounded-xl p-12 text-center">
              <MessageSquare className="mx-auto text-[var(--text-faint)] mb-3" size={48} />
              <p className="text-[var(--text-muted)]">No posts yet</p>
              <p className="text-sm text-[var(--text-faint)] mt-1">Be the first to share something!</p>
              <Button className="mt-4" onClick={() => setShowCreateModal(true)}>
                <Plus size={16} className="mr-1" /> Create Post
              </Button>
            </div>
          )}
        </motion.div>

        {/* Create Post Modal */}
        <Modal open={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create Post" size="lg">
          <div className="space-y-4">
            <div className="flex gap-3">
              <Avatar name={currentUser.displayName} size={40} src={currentUser.avatarUrl} />
              <div className="flex-1">
                <textarea
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="What's on your mind? Share your progress, ask a question, or help others..."
                  className="w-full min-h-[120px] p-3 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none"
                  rows={5}
                />
                <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <Hash size={13} /> #tag
                  </span>
                  <span className="flex items-center gap-1">
                    <AtSign size={13} /> @mention
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreatePost} disabled={!newPostContent.trim()}>
                Post
              </Button>
            </div>
          </div>
        </Modal>

        {/* Notifications Modal */}
        <Modal
          open={showNotifications}
          onClose={() => setShowNotifications(false)}
          title="Notifications"
          size="md"
        >
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="text-center text-[var(--text-muted)] py-8">No notifications yet</p>
            ) : (
              notifications.map((n) => (
                <NotificationItem key={n.id} notification={n} onClick={() => markNotificationRead(n.id)} />
              ))
            )}
          </div>
          <div className="flex justify-end pt-4 border-t border-[var(--glass-border)]">
            <Button variant="secondary" onClick={() => setShowNotifications(false)}>
              Close
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  )
}

function PostCard({
  post,
  index,
  onNavigate,
  onLike,
  onComment,
  onShare,
  onBookmark,
  onReport,
  replyingTo,
  replyContent,
  setReplyContent,
  onReplySubmit,
  expanded,
  onToggleExpand,
  currentUser,
}: {
  post: CommunityPost
  index: number
  onNavigate: () => void
  onLike: () => void
  onComment: () => void
  onShare: () => void
  onBookmark: () => void
  onReport: () => void
  replyingTo: string | null
  replyContent: string
  setReplyContent: (v: string) => void
  onReplySubmit: () => void
  expanded: boolean
  onToggleExpand: () => void
  currentUser: { displayName: string; avatarUrl: string }
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, type: 'spring', stiffness: 250, damping: 25 }}
      className="glass-strong rounded-xl overflow-hidden hover:shadow-2xl transition-all"
      onClick={onNavigate}
    >
      <div className="p-5 space-y-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Avatar name={post.author.displayName} size={44} src={post.author.avatarUrl} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-semibold text-[var(--text)] truncate">{post.author.displayName}</p>
              <span className="text-[var(--text-faint)]">@{post.author.username}</span>
              <span className="text-[var(--text-faint)]">·</span>
              <time className="text-sm text-[var(--text-faint)]">{timeAgo(post.postedAt)}</time>
              {post.isAnnouncement && (
                <Badge variant="subtle" className="text-xs">
                  <Bookmark size={10} className="mr-1" /> Announcement
                </Badge>
              )}
            </div>
            <p className="text-xs text-[var(--text-faint)] mt-0.5">
              {post.author.rank} · {post.author.streak}-day streak
            </p>
          </div>
          <Dropdown
            trigger={
              <button
                type="button"
                onClick={(e) => e.stopPropagation()}
                className="p-1 rounded-lg hover:bg-[var(--glass-bg)] text-[var(--text-muted)] transition-colors"
              >
                <MoreHorizontal size={20} />
              </button>
            }
            items={[
              { label: 'Bookmark', onClick: onBookmark, icon: <Bookmark size={14} /> },
              { label: 'Share', onClick: onShare, icon: <Share2 size={14} /> },
              { label: 'Report', onClick: onReport, icon: <Flag size={14} />, danger: true },
            ]}
            align="end"
          />
        </div>

        {/* Content */}
        <div className="text-[var(--text)]" onClick={(e) => e.stopPropagation()}>
          <p className="whitespace-pre-wrap break-words">{post.content}</p>
          {post.imageUrl && (
            <img
              src={post.imageUrl}
              alt=""
              className="mt-3 max-h-80 w-full object-cover rounded-lg"
            />
          )}
        </div>

        {/* Comments */}
        {expanded && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-[var(--glass-border)] pt-4 mt-4 space-y-3 overflow-hidden"
            >
              <div className="flex items-center gap-2">
                <MessageSquare size={16} className="text-[var(--text-muted)]" />
                <span className="font-medium text-[var(--text)]">
                  {post.comments.length} Comment{post.comments.length !== 1 ? 's' : ''}
                </span>
              </div>
              {post.comments.map((c) => (
                <div key={c.id} className="flex gap-2">
                  <Avatar name={c.author.displayName} size={30} src={c.author.avatarUrl} />
                  <div className="flex-1 glass rounded-lg p-2.5">
                    <p className="text-xs font-medium text-[var(--text)]">
                      {c.author.displayName}
                      <span className="ml-2 text-[var(--text-faint)]">{timeAgo(c.postedAt)}</span>
                    </p>
                    <p className="text-sm text-[var(--text)] mt-0.5">{c.content}</p>
                  </div>
                </div>
              ))}
              {replyingTo === post.id && (
                <div className="flex gap-2">
                  <Avatar name={currentUser.displayName} size={30} src={currentUser.avatarUrl} />
                  <div className="flex-1">
                    <input
                      type="text"
                      value={replyContent}
                      onChange={(e) => setReplyContent(e.target.value)}
                      placeholder="Write a reply..."
                      className="w-full px-3 py-2 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                      onKeyDown={(e) => e.key === 'Enter' && onReplySubmit()}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {/* Actions */}
        <div className="flex items-center gap-1 pt-2 border-t border-[var(--glass-border)]">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onLike()
            }}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              post.likedByMe
                ? 'text-[var(--danger)] bg-[var(--danger)]/10'
                : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--glass-bg)]'
            )}
          >
            <Heart size={18} className={post.likedByMe ? 'fill-current' : ''} />
            <span>{formatNumber(post.likes)}</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onComment()
            }}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              replyingTo === post.id
                ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--glass-bg)]'
            )}
          >
            <MessageSquare size={18} />
            <span>{formatNumber(post.comments.length)}</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onShare()
            }}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--glass-bg)] transition-colors"
          >
            <Share2 size={18} />
            <span>Share</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onToggleExpand()
            }}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
              expanded
                ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--glass-bg)]'
            )}
          >
            <ChevronDown size={18} className={expanded ? 'rotate-180' : ''} />
            <span>More</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}

function SinglePostView({
  post,
  onAddComment,
  replyContent,
  setReplyContent,
  replyingTo,
  onReplySubmit,
  currentUser,
}: {
  post: CommunityPost
  onAddComment: (postId: string) => void
  replyContent: string
  setReplyContent: (v: string) => void
  replyingTo: string | null
  onReplySubmit: () => void
  currentUser: { displayName: string; avatarUrl: string }
}) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Button variant="ghost" size="sm" className="justify-start" onClick={() => window.history.back()}>
        <RotateCcw size={16} className="mr-1" /> Back to Feed
      </Button>

      <PostCard
        post={post}
        index={0}
        onNavigate={() => {}}
        onLike={() => {}}
        onComment={() => {}}
        onShare={() => {}}
        onBookmark={() => {}}
        onReport={() => {}}
        replyingTo={replyingTo}
        replyContent={replyContent}
        setReplyContent={setReplyContent}
        onReplySubmit={onReplySubmit}
        expanded
        onToggleExpand={() => {}}
        currentUser={currentUser}
      />

      {/* Inline comment box */}
      <div className="glass-strong rounded-xl p-5">
        <div className="flex gap-3">
          <Avatar name={currentUser.displayName} size={36} src={currentUser.avatarUrl} />
          <div className="flex-1">
            <input
              type="text"
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write a comment..."
              className="w-full px-4 py-2.5 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              onKeyDown={(e) => e.key === 'Enter' && replyContent.trim() && onAddComment(post.id)}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function NotificationItem({
  notification,
  onClick,
}: {
  notification: AppNotification
  onClick: () => void
}) {
  const icons: Record<AppNotification['type'], React.ElementType> = {
    xp: Zap,
    rank: Trophy,
    follower: Users,
    comment: MessageSquare,
    tutorial: PlayCircle,
    skill: BookOpen,
    community: Users,
    achievement: Trophy,
  }
  const Icon = icons[notification.type] || Bell

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-start gap-3 p-3 rounded-lg text-left transition-colors',
        !notification.read && 'bg-[var(--accent-soft)]/50'
      )}
    >
      <div className="flex-shrink-0 p-2 rounded-lg" style={{ background: 'var(--accent-soft)' }}>
        <Icon size={16} className="text-[var(--accent)]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm', !notification.read && 'font-medium')}>{notification.title}</p>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">{notification.body}</p>
        <p className="text-xs text-[var(--text-faint)] mt-1">{timeAgo(notification.createdAt)}</p>
      </div>
      {!notification.read && (
        <div className="w-2 h-2 rounded-full mt-2" style={{ background: 'var(--accent)' }} />
      )}
    </button>
  )
}