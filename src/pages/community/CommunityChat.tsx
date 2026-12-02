import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { useAppStore } from '@/features/state/AppStore'
import type { User } from '@/types'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/utils/cn'
import { timeAgo } from '@/utils/format'
import {
  Send,
  Search,
  MoreHorizontal,
  Paperclip,
  Smile,
  Users,
  Bell,
  BellOff,
  ChevronLeft,
  X,
  Check,
  CheckCheck,
  MessageSquare,
  Settings,
  Plus,
} from 'lucide-react'

export function CommunityChat() {
  const { currentUser } = useAppStore()
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [messageInput, setMessageInput] = useState('')
  const [showCreateRoom, setShowCreateRoom] = useState(false)
  const [newRoomName, setNewRoomName] = useState('')
  const [newRoomType, setNewRoomType] = useState<'public' | 'private' | 'direct'>('public')
  const [showRoomInfo, setShowRoomInfo] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Mock data - in production these would come from Firebase
  const MOCK_CHAT_ROOMS = [
    { id: 'room-1', name: 'General', type: 'public', participants: 12, onlineCount: 8, unreadCount: 0, avatarUrl: '/avatars/1.jpg', lastMessage: { content: 'Welcome to the General room!', senderName: 'Alex', createdAt: new Date() }, avatar: '/avatars/1.jpg' },
    { id: 'room-2', name: 'Web Dev', type: 'public', participants: 7, onlineCount: 5, unreadCount: 3, avatarUrl: '/avatars/2.jpg', lastMessage: { content: 'Just deployed my first site!', senderName: 'Sam', createdAt: new Date() }, avatar: '/avatars/2.jpg' },
    { id: 'room-3', name: 'Design', type: 'public', participants: 5, onlineCount: 3, unreadCount: 1, avatarUrl: '/avatars/3.jpg', lastMessage: { content: 'Color palette ideas?', senderName: 'Riya', createdAt: new Date() }, avatar: '/avatars/3.jpg' },
  ]

  const MOCK_MESSAGES = [
    { id: 'm-1', roomId: 'room-1', senderName: 'Alex', senderAvatar: '/avatars/1.jpg', content: 'Welcome to the General room!', createdAt: new Date(Date.now() - 300000), readBy: [], attachments: [] },
    { id: 'm-2', roomId: 'room-1', senderName: 'Sam', senderAvatar: '/avatars/2.jpg', content: 'Hi everyone!', createdAt: new Date(Date.now() - 600000), readBy: [], attachments: [] },
    { id: 'm-3', roomId: 'room-2', senderName: 'Sam', senderAvatar: '/avatars/2.jpg', content: 'Just deployed my first site!', createdAt: new Date(Date.now() - 900000), readBy: [], attachments: [] },
    { id: 'm-4', roomId: 'room-3', senderName: 'Riya', senderAvatar: '/avatars/3.jpg', content: 'Color palette ideas?', createdAt: new Date(Date.now() - 1200000), readBy: [], attachments: [] },
  ]

  const room = MOCK_CHAT_ROOMS.find(r => r.id === selectedRoom)
  const messages = MOCK_MESSAGES.filter(m => m.roomId === selectedRoom || (selectedRoom === null && m.roomId === 'room-1'))
  const filteredRooms = MOCK_CHAT_ROOMS.filter(r =>
    r.name.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollTop = messagesEndRef.current.scrollHeight
    }
  }, [messages])

  const handleSendMessage = () => {
    if (!messageInput.trim() || !room) return
    setMessageInput('')
  }

  if (!room && !showCreateRoom) {
    return (
      <div className="min-h-screen flex items-center justify-center glass-strong rounded-xl">
        <div className="text-center">
          <MessageSquare className="mx-auto text-[var(--text-faint)] mb-3" size={48} />
          <p className="text-[var(--text-muted)]">Select a chat room to start messaging</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Desktop layout: sidebar + chat */}
      <div className="flex lg:flex lg:min-w-[calc(100vw-200px)]">
        {/* Sidebar - Room List */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-80 glass-strong border-r border-[var(--glass-border)] flex flex-col overflow-y-auto"
        >
          {/* Header */}
          <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between">
            <h2 className="font-semibold text-[var(--text)]">Messages</h2>
            <Button variant="ghost" size="sm" onClick={() => setShowCreateRoom(true)}>
              <Plus size={16} />
            </Button>
          </div>

          {/* Search */}
          <div className="p-4 border-b border-[var(--glass-border)]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" size={16} />
              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              />
            </div>
          </div>

          {/* Room List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filteredRooms.map((r, i) => (
              <ChatRoomItem
                key={r.id}
                room={r}
                active={r.id === selectedRoom}
                index={i}
                onClick={() => setSelectedRoom(r.id)}
              />
            ))}
            {filteredRooms.length === 0 && (
              <div className="text-center py-8 text-[var(--text-faint)] text-sm">
                No conversations found
              </div>
            )}
          </div>

          {/* User Status */}
          <div className="p-4 border-t border-[var(--glass-border)]">
            <div className="flex items-center gap-3">
              <Avatar name={currentUser.displayName} size={36} src={currentUser.avatarUrl} />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[var(--text)] truncate">{currentUser.displayName}</p>
                <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Online
                </p>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* Chat Area */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 flex flex-col overflow-y-auto"
        >
          {/* Chat Header */}
          <div className="flex items-center gap-3 p-4 border-b border-[var(--glass-border)] glass">
            <div className="relative">
              {selectedRoom && (
                <Avatar name={selectedRoom.name} size={40} src={selectedRoom.avatarUrl} />
              )}
              {selectedRoom && selectedRoom.unreadCount > 0 && (
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[var(--accent)] text-white text-xs font-medium flex items-center justify-center">
                  {selectedRoom.unreadCount > 9 ? '9+' : selectedRoom.unreadCount}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              {selectedRoom && (
                <>
                  <h3 className="font-semibold text-[var(--text)] truncate">{selectedRoom.name}</h3>
                  <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                    {selectedRoom.type === 'dm' ? 'Direct message' : `${selectedRoom.participants.length} members`}
                    {selectedRoom.onlineCount > 0 && selectedRoom.type !== 'dm' && (
                      <span className="text-emerald-400">· {selectedRoom.onlineCount} online</span>
                    )}
                  </p>
                </>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => setShowRoomInfo(true)}>
                <Settings size={18} />
              </Button>
              <Button variant="ghost" size="sm">
                <Bell size={18} />
              </Button>
              <Button variant="ghost" size="sm">
                <MoreHorizontal size={18} />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={el => { if (el) el.scrollTop = el.scrollHeight; }}>
            <AnimatePresence>
              {messages.map((msg, i) => (
                <MessageBubble key={msg.id} message={msg} index={i} isOwn={msg.senderId === currentUser.id || msg.sender === currentUser.displayName} currentUser={currentUser} />
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-[var(--glass-border)] glass">
            <div className="flex items-end gap-2">
              <Button variant="ghost" size="sm" className="p-2">
                <Paperclip size={20} />
              </Button>
              <div className="flex-1 relative">
                <textarea
                  value={messageInput}
                  onChange={e => setMessageInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  placeholder="Type a message..."
                  className="w-full px-4 py-2.5 pr-12 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none min-h-[44px] max-h-32"
                  rows={1}
                />
                <div className="absolute right-3 bottom-2 flex items-center gap-1">
                  <Button variant="ghost" size="sm" className="p-1.5" onClick={() => {}}>
                    <Smile size={18} />
                  </Button>
                </div>
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!messageInput.trim()}
                className="h-10"
                style={{ background: 'var(--accent)' }}
              >
                <Send size={18} />
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mobile layout */}
      <div className="lg:hidden flex flex-col h-full">
        {selectedRoom ? (
          <MobileChatView
            room={room}
            messages={messages}
            messageInput={messageInput}
            setMessageInput={setMessageInput}
            onSend={handleSendMessage}
            onBack={() => setSelectedRoom(null)}
            currentUser={currentUser}
            onRoomInfo={() => setShowRoomInfo(true)}
          />
        ) : (
          <MobileRoomList
            rooms={filteredRooms}
            search={search}
            setSearch={setSearch}
            onSelectRoom={setSelectedRoom}
            onCreateRoom={() => setShowCreateRoom(true)}
          />
        )}
      </div>

      {/* Create Room Modal */}
      <AnimatePresence>
        {showCreateRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowCreateRoom(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-strong rounded-2xl p-6 w-full max-w-md"
              onClick={e => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold text-[var(--text)] mb-4">Create New Chat</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-muted)] mb-1">Name</label>
                  <input
                    type="text"
                    value={newRoomName}
                    onChange={e => setNewRoomName(e.target.value)}
                    placeholder="Chat name"
                    className="w-full px-4 py-2.5 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-muted)] mb-1">Type</label>
                  <div className="flex gap-2">
                    {(['public', 'private', 'direct'] as const).map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setNewRoomType(type)}
                        className={cn(
                          'flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
                          newRoomType === type
                            ? 'bg-[var(--accent)] text-white'
                            : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--glass-bg)] border border-[var(--glass-border)]'
                        )}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-6">
                <Button variant="secondary" className="flex-1" onClick={() => setShowCreateRoom(false)}>Cancel</Button>
                <Button className="flex-1" onClick={() => { setShowCreateRoom(false); setNewRoomName(''); }}>Create</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Room Info Modal */}
      <AnimatePresence>
        {showRoomInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end justify-center p-4 bg-black/50 backdrop-blur-sm lg:items-center"
            onClick={() => setShowRoomInfo(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="glass-strong rounded-t-2xl lg:rounded-2xl p-6 w-full max-w-md lg:max-w-lg max-h-[80vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-[var(--text)]">Room Info</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowRoomInfo(false)}>
                  <X size={20} />
                </Button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar name={room?.name} size={56} src={room?.avatarUrl} />
                  <div>
                    <h4 className="font-semibold text-[var(--text)]">{room?.name}</h4>
                    <p className="text-sm text-[var(--text-muted)]">
                      {room?.type === 'dm' ? 'Direct message' : `${room?.participants.length} members`}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="subtle" className="capitalize">{room?.type}</Badge>
                      {room?.unreadCount > 0 && <Badge variant="default">{room?.unreadCount} unread</Badge>}
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="font-medium text-[var(--text)] mb-3">Members</h5>
                  <div className="space-y-2">
                    {room?.participants?.slice(0, 10).map(p => (
                      <div key={p.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--glass-bg)]">
                        <Avatar name={p.displayName} size={36} src={p.avatarUrl} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-[var(--text)] truncate">{p.displayName}</p>
                          <p className="text-xs text-[var(--text-muted)]">@{p.username}</p>
                        </div>
                        {p.id === currentUser.id && <Badge variant="subtle" className="text-xs">You</Badge>}
                      </div>
                    ))}
                    {room?.participants?.length > 10 && (
                      <p className="text-sm text-[var(--text-muted)] text-center py-2">
                        +{room?.participants?.length - 10} more members
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--glass-border)] flex gap-2">
                  <Button variant="secondary" className="flex-1">
                    <BellOff size={16} className="mr-1" /> Mute
                  </Button>
                  <Button variant="ghost" className="flex-1 text-[var(--danger)]">
                    <Users size={16} className="mr-1" /> Leave
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ChatRoomItem({ room, active, index, onClick }: { room: typeof MOCK_CHAT_ROOMS[0]; active: boolean; index: number; onClick: () => void }) {
  const lastMessage = room.lastMessage
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.02, type: 'spring', stiffness: 250, damping: 25 }}
      className={cn(
        'w-full flex items-center gap-3 p-3 rounded-xl text-left transition-colors',
        active
          ? 'bg-[var(--accent-soft)]'
          : 'hover:bg-[var(--glass-bg)]'
      )}
    >
      <div className="relative flex-shrink-0">
        <Avatar name={room.name} size={44} src={room.avatarUrl} />
        {room.unreadCount > 0 && (
          <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[var(--accent)] text-white text-xs font-medium flex items-center justify-center">
            {room.unreadCount > 9 ? '9+' : room.unreadCount}
          </span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h4 className={cn('font-medium truncate', active ? 'text-[var(--accent)]' : 'text-[var(--text)]')}>{room.name}</h4>
          <time className="text-xs text-[var(--text-faint)] whitespace-nowrap ml-2">{lastMessage ? timeAgo(lastMessage.createdAt) : ''}</time>
        </div>
        <p className={cn('text-sm truncate', active ? 'text-[var(--accent)]/80' : 'text-[var(--text-muted)]')}>
          {lastMessage ? `${lastMessage.senderName}: ${lastMessage.content}` : 'No messages yet'}
        </p>
      </div>
      {room.type === 'dm' && (
        <div className="w-2 h-2 rounded-full bg-emerald-400" title="Online" />
      )}
    </motion.button>
  )
}

function MessageBubble({ message, index, isOwn, currentUser }: { message: typeof MOCK_MESSAGES[0]; index: number; isOwn: boolean; currentUser: User }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.01, 0.2), type: 'spring', stiffness: 250, damping: 25 }}
      className={cn('flex gap-2', isOwn && 'flex-row-reverse')}
    >
      {!isOwn && (
        <Avatar name={message.senderName} size={28} src={message.senderAvatar} className="flex-shrink-0 mt-1" />
      )}
      <div className={cn('max-w-[70%]', isOwn ? 'flex flex-col items-end' : 'flex flex-col items-start')}>
        {!isOwn && <p className="text-xs text-[var(--text-faint)] mb-1 ml-1">{message.senderName}</p>}
        <div className={cn(
          'relative px-4 py-2 rounded-2xl',
          isOwn
            ? 'bg-[var(--accent)] text-white rounded-tr-sm'
            : 'glass-strong text-[var(--text)] rounded-tl-sm'
        )}>
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
          {message.attachments && message.attachments.length > 0 && (
            <div className="mt-2 grid gap-2 grid-cols-2">
              {message.attachments.map((att, i) => (
                <div key={i} className="relative aspect-video rounded-lg overflow-hidden bg-[var(--glass-bg)]">
                  {att.type === 'image' && <img src={att.url} alt="" className="w-full h-full object-cover" />}
                  {att.type === 'video' && <video src={att.url} className="w-full h-full object-cover" muted />}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1 text-xs" style={{ color: isOwn ? 'rgba(255,255,255,0.7)' : 'var(--text-faint)' }}>
          <time>{timeAgo(message.createdAt)}</time>
          {isOwn && message.readBy.length > 1 && <CheckCheck size={12} />}
          {isOwn && message.readBy.length === 1 && <Check size={12} />}
        </div>
      </div>
      {isOwn && <Avatar name={currentUser.displayName} size={28} src={currentUser.avatarUrl} className="flex-shrink-0 mt-1" />}
    </motion.div>
  )
}

function MobileRoomList({
  rooms,
  search,
  setSearch,
  onSelectRoom,
  onCreateRoom,
}: {
  rooms: typeof MOCK_CHAT_ROOMS
  search: string
  setSearch: (v: string) => void
  onSelectRoom: (id: string) => void
  onCreateRoom: () => void
}) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between">
        <h2 className="font-semibold text-[var(--text)]">Messages</h2>
        <Button variant="ghost" size="sm" onClick={onCreateRoom}>
          <Plus size={18} />
        </Button>
      </div>
      <div className="p-4 border-b border-[var(--glass-border)]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-faint)]" size={16} />
          <input
            type="text"
            placeholder="Search conversations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {rooms.map((r, i) => (
          <ChatRoomItem key={r.id} room={r} active={false} index={i} onClick={() => onSelectRoom(r.id)} />
        ))}
      </div>
    </div>
  )
}

function MobileChatView({
  room,
  messages,
  messageInput,
  setMessageInput,
  onSend,
  onBack,
  currentUser,
  onRoomInfo,
}: {
  room: typeof MOCK_CHAT_ROOMS[0]
  messages: typeof MOCK_MESSAGES
  messageInput: string
  setMessageInput: (v: string) => void
  onSend: () => void
  onBack: () => void
  currentUser: User
  onRoomInfo: () => void
}) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b border-[var(--glass-border)] glass">
        <Button variant="ghost" size="sm" onClick={onBack}>
          <ChevronLeft size={20} />
        </Button>
        <Avatar name={room.name} size={40} src={room.avatarUrl} />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[var(--text)] truncate">{room.name}</h3>
          <p className="text-xs text-[var(--text-muted)]">
            {room.type === 'dm' ? 'Direct message' : `${room.participants.length} members`}
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={onRoomInfo}>
          <MoreHorizontal size={18} />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={el => { if (el) el.scrollTop = el.scrollHeight; }}>
        {messages.map((msg, i) => (
          <MessageBubble key={msg.id} message={msg} index={i} isOwn={msg.senderId === currentUser.id || msg.sender === currentUser.displayName} currentUser={currentUser} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-[var(--glass-border)] glass">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              value={messageInput}
              onChange={e => setMessageInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), onSend())}
              placeholder="Type a message..."
              className="w-full px-4 py-2.5 pr-12 rounded-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text)] placeholder-[var(--text-faint)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] resize-none min-h-[44px] max-h-32"
              rows={1}
            />
          </div>
          <Button onClick={onSend} disabled={!messageInput.trim()} className="h-10" style={{ background: 'var(--accent)' }}>
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  )
}