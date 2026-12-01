import type { CommunityPost, Conversation, User } from '@/types'
import { MOCK_USERS } from '@/data/mock/users'
import { isoDaysAgo } from '@/utils/format'

const U = MOCK_USERS

export const POSTS: CommunityPost[] = [
  {
    id: 'p1',
    author: U[1],
    content:
      'Shipped a small open-source CLI this weekend: https://github.com/shipcli/shipcli — one command to generate changelogs and version bumps for small projects. Would love feedback from anyone who has release tooling pain.',
    likes: 142,
    likedByMe: false,
    comments: [
      { id: 'c1', author: U[2], content: 'Clean API. Starred it. What is the MIT license covering?', postedAt: isoDaysAgo(1, 4), likes: 12 },
      { id: 'c2', author: U[5], content: 'Trying it tonight. The auto version bump is exactly what I needed.', postedAt: isoDaysAgo(1, 1), likes: 5 },
    ],
    postedAt: isoDaysAgo(1, 6),
    skillId: 's8',
  },
  {
    id: 'p2',
    author: U[3],
    content:
      'I keep getting asked how to start with LLM systems. Short answer: start with retrieval + evaluation. If you cannot measure your pipeline, you cannot improve it. A practical eval setup beats a bigger model almost every time.',
    likes: 87,
    likedByMe: true,
    comments: [
      { id: 'c3', author: U[0], content: 'Agreed. Evals first, then scale.', postedAt: isoDaysAgo(2, 3), likes: 8 },
    ],
    postedAt: isoDaysAgo(2, 5),
    skillId: 's4',
  },
  {
    id: 'p3',
    author: U[2],
    content:
      'Hot take: most "design systems" are just a folder of buttons. The real value is in the tokens and the governance, not the components. Fight me in the comments.',
    likes: 210,
    likedByMe: false,
    comments: [
      { id: 'c4', author: U[1], content: 'Governance is the hard part, agreed.', postedAt: isoDaysAgo(3, 1), likes: 15 },
      { id: 'c5', author: U[4], content: 'Counter: the folder of buttons is where the wins land first.', postedAt: isoDaysAgo(3, 2), likes: 6 },
    ],
    postedAt: isoDaysAgo(3, 4),
    skillId: 's2',
  },
  {
    id: 'p4',
    author: U[5],
    content:
      'Just finished the Game Dev with Web Engines path. Built a little arcade game, shipped it on a page, and honestly the game loop lesson was the one that made everything click.',
    likes: 54,
    likedByMe: false,
    comments: [],
    postedAt: isoDaysAgo(4, 2),
    skillId: 's6',
  },
  {
    id: 'p5',
    author: U[6],
    content:
      'Reminder: the weekly "Explore an open-source tool" challenge is worth 150 XP. I submitted a tiny PR to a repo I use daily — best 30 minutes of my week.',
    likes: 38,
    likedByMe: false,
    comments: [],
    postedAt: isoDaysAgo(5, 1),
    skillId: 's8',
  },
  {
    id: 'p6',
    author: U[1],
    content:
      '📣 AERA ANNOUNCEMENT — Creator Studio is live in Phase 1. Publish skills, tutorials, and open-source tools directly from the platform. Head over to Creator Studio to start building your presence.',
    likes: 320,
    likedByMe: false,
    comments: [],
    postedAt: isoDaysAgo(0, 8),
    isAnnouncement: true,
  },
]

export const CONVERSATIONS: Conversation[] = [
  {
    id: 'ch1',
    kind: 'channel',
    name: 'general',
    description: 'Open chat for everything Aera.',
    members: MOCK_USERS,
    unread: 3,
    online: 5,
    icon: 'hash',
    messages: [
      { id: 'm1', senderId: 'u1', content: 'Anyone else doing the LLM systems track? Sharing eval setups in the thread', timestamp: isoDaysAgo(0, 3) },
      { id: 'm2', senderId: 'u3', content: 'I have a minimal harness: 12 prompts, schema checks, and a regression diff. Works well.', timestamp: isoDaysAgo(0, 2) },
      { id: 'm3', senderId: 'u2', content: 'Sharing it in #resources — would save the others hours.', timestamp: isoDaysAgo(0, 1) },
    ],
  },
  {
    id: 'ch2',
    kind: 'channel',
    name: 'frontend',
    description: 'React, CSS, and web platform talk.',
    members: [MOCK_USERS[0], MOCK_USERS[1], MOCK_USERS[5]],
    unread: 0,
    online: 3,
    icon: 'hash',
    messages: [
      { id: 'm4', senderId: 'u5', content: 'Container queries quietly fixed a whole class of our responsive bugs this week.', timestamp: isoDaysAgo(0, 5) },
      { id: 'm5', senderId: 'u1', content: 'Same. The UI/UX Design path covers them in chapter 2 if anyone is behind.', timestamp: isoDaysAgo(0, 4) },
    ],
  },
  {
    id: 'ch3',
    kind: 'channel',
    name: 'ai-ml',
    description: 'Models, pipelines, and applied ML.',
    members: [MOCK_USERS[0], MOCK_USERS[3], MOCK_USERS[4]],
    unread: 1,
    online: 2,
    icon: 'hash',
    messages: [
      { id: 'm6', senderId: 'u4', content: 'The Backpropagation Intuitively tutorial is a must. Watching it twice.', timestamp: isoDaysAgo(1, 2) },
    ],
  },
  {
    id: 'ch4',
    kind: 'channel',
    name: 'show-off',
    description: 'Share what you built. Be kind.',
    members: MOCK_USERS,
    unread: 0,
    online: 4,
    icon: 'rocket',
    messages: [
      { id: 'm7', senderId: 'u6', content: 'Just published my first open source tool. Feedback welcome!', timestamp: isoDaysAgo(0, 6) },
    ],
  },
  {
    id: 'dm1',
    kind: 'dm',
    name: 'Arjun Mehta',
    members: [MOCK_USERS[0], MOCK_USERS[1]],
    unread: 2,
    online: 1,
    messages: [
      { id: 'm8', senderId: 'u1', content: 'Hey! Saw your post on LLM evals — can share the harness repo?', timestamp: isoDaysAgo(0, 1) },
      { id: 'm9', senderId: 'u0', content: 'Sure, sending it now. Also great to see you on the weekly leaderboard 🔥', timestamp: isoDaysAgo(0, 0) },
    ],
  },
  {
    id: 'dm2',
    kind: 'dm',
    name: 'Mira Chen',
    members: [MOCK_USERS[0], MOCK_USERS[2]],
    unread: 0,
    online: 0,
    messages: [
      { id: 'm10', senderId: 'u2', content: 'Your design tokens project looks sharp. Mind sharing the source file?', timestamp: isoDaysAgo(2, 0) },
    ],
  },
]

export const TRENDING_TOPICS = [
  { id: 'tt1', topic: '#llm-evals', posts: 214, delta: 42 },
  { id: 'tt2', topic: '#design-systems', posts: 156, delta: 18 },
  { id: 'tt3', topic: '#open-source', posts: 132, delta: 61 },
  { id: 'tt4', topic: '#game-dev', posts: 88, delta: 7 },
  { id: 'tt5', topic: '#security', posts: 74, delta: 12 },
]

// Chat rooms for CommunityChat
export interface ChatRoom {
  id: string
  name: string
  type: 'channel' | 'dm' | 'group'
  avatarUrl?: string
  participants: User[]
  lastMessage?: ChatMessage
  unreadCount: number
  onlineCount: number
}

export interface ChatMessage {
  id: string
  roomId: string
  senderId: string
  senderName: string
  senderAvatar: string
  content: string
  createdAt: string
  readBy: string[]
  attachments?: Array<{ type: 'image' | 'video' | 'file'; url: string; name?: string }>
}

export const MOCK_CHAT_ROOMS: ChatRoom[] = [
  {
    id: 'r1',
    name: 'general',
    type: 'channel',
    avatarUrl: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop',
    participants: MOCK_USERS,
    lastMessage: {
      id: 'm1',
      roomId: 'r1',
      senderId: 'u3',
      senderName: 'Mira Chen',
      senderAvatar: U[2].avatarUrl,
      content: 'Sharing it in #resources — would save the others hours.',
      createdAt: isoDaysAgo(0, 1),
      readBy: ['u0', 'u1', 'u2'],
    },
    unreadCount: 3,
    onlineCount: 5,
  },
  {
    id: 'r2',
    name: 'frontend',
    type: 'channel',
    avatarUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=100&h=100&fit=crop',
    participants: [MOCK_USERS[0], MOCK_USERS[1], MOCK_USERS[5]],
    lastMessage: {
      id: 'm2',
      roomId: 'r2',
      senderId: 'u1',
      senderName: 'Arjun Mehta',
      senderAvatar: U[1].avatarUrl,
      content: 'Same. The UI/UX Design path covers them in chapter 2 if anyone is behind.',
      createdAt: isoDaysAgo(0, 4),
      readBy: ['u0', 'u1', 'u5'],
    },
    unreadCount: 0,
    onlineCount: 3,
  },
  {
    id: 'r3',
    name: 'ai-ml',
    type: 'channel',
    avatarUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=100&h=100&fit=crop',
    participants: [MOCK_USERS[0], MOCK_USERS[3], MOCK_USERS[4]],
    lastMessage: {
      id: 'm3',
      roomId: 'r3',
      senderId: 'u4',
      senderName: 'Yuki Tanaka',
      senderAvatar: U[4].avatarUrl,
      content: 'The Backpropagation Intuitively tutorial is a must. Watching it twice.',
      createdAt: isoDaysAgo(1, 2),
      readBy: ['u0', 'u4'],
    },
    unreadCount: 1,
    onlineCount: 2,
  },
  {
    id: 'r4',
    name: 'show-off',
    type: 'channel',
    avatarUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=100&h=100&fit=crop',
    participants: MOCK_USERS,
    lastMessage: {
      id: 'm4',
      roomId: 'r4',
      senderId: 'u6',
      senderName: 'Diego Santos',
      senderAvatar: U[6].avatarUrl,
      content: 'Just published my first open source tool. Feedback welcome!',
      createdAt: isoDaysAgo(0, 6),
      readBy: ['u0', 'u1', 'u2', 'u6'],
    },
    unreadCount: 0,
    onlineCount: 4,
  },
  {
    id: 'dm1',
    name: 'Arjun Mehta',
    type: 'dm',
    participants: [MOCK_USERS[0], MOCK_USERS[1]],
    lastMessage: {
      id: 'm5',
      roomId: 'dm1',
      senderId: 'u1',
      senderName: 'Arjun Mehta',
      senderAvatar: U[1].avatarUrl,
      content: 'Hey! Saw your post on LLM evals — can share the harness repo?',
      createdAt: isoDaysAgo(0, 1),
      readBy: ['u1'],
    },
    unreadCount: 2,
    onlineCount: 1,
  },
  {
    id: 'dm2',
    name: 'Mira Chen',
    type: 'dm',
    participants: [MOCK_USERS[0], MOCK_USERS[2]],
    lastMessage: {
      id: 'm6',
      roomId: 'dm2',
      senderId: 'u2',
      senderName: 'Mira Chen',
      senderAvatar: U[2].avatarUrl,
      content: 'Your design tokens project looks sharp. Mind sharing the source file?',
      createdAt: isoDaysAgo(2, 0),
      readBy: ['u0', 'u2'],
    },
    unreadCount: 0,
    onlineCount: 0,
  },
  {
    id: 'dm3',
    name: 'Yuki Tanaka',
    type: 'dm',
    participants: [MOCK_USERS[0], MOCK_USERS[4]],
    lastMessage: {
      id: 'm7',
      roomId: 'dm3',
      senderId: 'u0',
      senderName: 'Alex Rivera',
      senderAvatar: U[0].avatarUrl,
      content: 'Thanks for the tutorial recommendation! It really helped.',
      createdAt: isoDaysAgo(3, 1),
      readBy: ['u0', 'u4'],
    },
    unreadCount: 0,
    onlineCount: 0,
  },
]

export const MOCK_MESSAGES: ChatMessage[] = [
  // General channel messages
  {
    id: 'msg1',
    roomId: 'r1',
    senderId: 'u0',
    senderName: 'Alex Rivera',
    senderAvatar: U[0].avatarUrl,
    content: 'Anyone else doing the LLM systems track? Sharing eval setups in the thread',
    createdAt: isoDaysAgo(0, 3),
    readBy: ['u0', 'u1', 'u2', 'u3', 'u4', 'u5', 'u6'],
  },
  {
    id: 'msg2',
    roomId: 'r1',
    senderId: 'u3',
    senderName: 'Mira Chen',
    senderAvatar: U[2].avatarUrl,
    content: 'I have a minimal harness: 12 prompts, schema checks, and a regression diff. Works well.',
    createdAt: isoDaysAgo(0, 2),
    readBy: ['u0', 'u1', 'u2', 'u3'],
  },
  {
    id: 'msg3',
    roomId: 'r1',
    senderId: 'u1',
    senderName: 'Arjun Mehta',
    senderAvatar: U[1].avatarUrl,
    content: 'Sharing it in #resources — would save the others hours.',
    createdAt: isoDaysAgo(0, 1),
    readBy: ['u0', 'u1', 'u2'],
  },
  // Frontend channel messages
  {
    id: 'msg4',
    roomId: 'r2',
    senderId: 'u5',
    senderName: 'Sam Wilson',
    senderAvatar: U[5].avatarUrl,
    content: 'Container queries quietly fixed a whole class of our responsive bugs this week.',
    createdAt: isoDaysAgo(0, 5),
    readBy: ['u0', 'u1', 'u5'],
  },
  {
    id: 'msg5',
    roomId: 'r2',
    senderId: 'u1',
    senderName: 'Arjun Mehta',
    senderAvatar: U[1].avatarUrl,
    content: 'Same. The UI/UX Design path covers them in chapter 2 if anyone is behind.',
    createdAt: isoDaysAgo(0, 4),
    readBy: ['u0', 'u1', 'u5'],
  },
  // AI-ML channel messages
  {
    id: 'msg6',
    roomId: 'r3',
    senderId: 'u4',
    senderName: 'Yuki Tanaka',
    senderAvatar: U[4].avatarUrl,
    content: 'The Backpropagation Intuitively tutorial is a must. Watching it twice.',
    createdAt: isoDaysAgo(1, 2),
    readBy: ['u0', 'u4'],
  },
  // Show-off channel messages
  {
    id: 'msg7',
    roomId: 'r4',
    senderId: 'u6',
    senderName: 'Diego Santos',
    senderAvatar: U[6].avatarUrl,
    content: 'Just published my first open source tool. Feedback welcome!',
    createdAt: isoDaysAgo(0, 6),
    readBy: ['u0', 'u1', 'u2', 'u6'],
  },
  // DM with Arjun
  {
    id: 'msg8',
    roomId: 'dm1',
    senderId: 'u1',
    senderName: 'Arjun Mehta',
    senderAvatar: U[1].avatarUrl,
    content: 'Hey! Saw your post on LLM evals — can share the harness repo?',
    createdAt: isoDaysAgo(0, 1),
    readBy: ['u1'],
  },
  {
    id: 'msg9',
    roomId: 'dm1',
    senderId: 'u0',
    senderName: 'Alex Rivera',
    senderAvatar: U[0].avatarUrl,
    content: 'Sure, sending it now. Also great to see you on the weekly leaderboard 🔥',
    createdAt: isoDaysAgo(0, 0),
    readBy: ['u0', 'u1'],
  },
  // DM with Mira
  {
    id: 'msg10',
    roomId: 'dm2',
    senderId: 'u2',
    senderName: 'Mira Chen',
    senderAvatar: U[2].avatarUrl,
    content: 'Your design tokens project looks sharp. Mind sharing the source file?',
    createdAt: isoDaysAgo(2, 0),
    readBy: ['u0', 'u2'],
  },
  // DM with Yuki
  {
    id: 'msg11',
    roomId: 'dm3',
    senderId: 'u0',
    senderName: 'Alex Rivera',
    senderAvatar: U[0].avatarUrl,
    content: 'Thanks for the tutorial recommendation! It really helped.',
    createdAt: isoDaysAgo(3, 1),
    readBy: ['u0', 'u4'],
  },
]

// Current user for chat (alias for U[0])
export const currentUser = U[0]
