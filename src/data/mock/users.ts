import type { User, Achievement, Rank } from '@/types'
import { isoDaysAgo, isoDaysFromNow } from '@/utils/format'

export const RANKS: { name: Rank; minXp: number; color: string; icon: string }[] = [
  { name: 'Beginner', minXp: 0, color: '#94a3b8', icon: 'seedling' },
  { name: 'Explorer', minXp: 500, color: '#38bdf8', icon: 'compass' },
  { name: 'Apprentice', minXp: 1500, color: '#34d399', icon: 'hammer' },
  { name: 'Skilled', minXp: 3000, color: '#22d3ee', icon: 'zap' },
  { name: 'Advanced', minXp: 5500, color: '#a78bfa', icon: 'flame' },
  { name: 'Expert', minXp: 9000, color: '#f472b6', icon: 'gem' },
  { name: 'Master', minXp: 14000, color: '#fbbf24', icon: 'crown' },
  { name: 'Grandmaster', minXp: 20000, color: '#fb7185', icon: 'laurel' },
  { name: 'Aera Elite', minXp: 30000, color: '#5b5ff0', icon: 'star' },
]

export function rankForXp(xp: number) {
  let current = RANKS[0]
  let next: (typeof RANKS)[number] | null = null
  for (const r of RANKS) {
    if (xp >= r.minXp) {
      current = r
      next = null
    } else {
      next = r
      break
    }
  }
  if (!next) next = RANKS[RANKS.length - 1]
  return { current, next, nextMin: next.minXp }
}

export function levelForXp(xp: number): number {
  return Math.floor(Math.sqrt(xp / 100)) + 1
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: 'footprints',
    earnedAt: isoDaysAgo(42),
    earned: true,
  },
  {
    id: 'a2',
    name: 'On Fire',
    description: 'Maintain a 7-day learning streak',
    icon: 'flame',
    earnedAt: isoDaysAgo(12),
    earned: true,
  },
  {
    id: 'a3',
    name: 'Skill Builder',
    description: 'Complete 3 full skills',
    icon: 'layers',
    earnedAt: isoDaysAgo(6),
    earned: true,
  },
  {
    id: 'a4',
    name: 'Explorer',
    description: 'Try 5 different skill categories',
    icon: 'compass',
    earnedAt: isoDaysAgo(3),
    earned: true,
  },
  {
    id: 'a5',
    name: 'Social Butterfly',
    description: 'Join 3 community discussions',
    icon: 'users',
    earnedAt: isoDaysFromNow(5),
    earned: false,
  },
  {
    id: 'a6',
    name: 'Marathoner',
    description: 'Complete a 30-day streak',
    icon: 'trophy',
    earnedAt: isoDaysFromNow(20),
    earned: false,
  },
]

export const CURRENT_USER: User = {
  id: 'u-me',
  username: 'nova.dev',
  displayName: 'Nova',
  avatarUrl: '',
  bio: 'Full-stack tinkerer learning in public. Currently exploring AI systems and design.',
  level: 7,
  totalXp: 4820,
  weeklyXp: 640,
  monthlyXp: 2140,
  rank: 'Advanced',
  streak: 14,
  skillsCompleted: 4,
  skillsInProgress: 3,
  joinedAt: isoDaysAgo(365),
  achievements: ACHIEVEMENTS,
}

export const MOCK_USERS: User[] = [
  CURRENT_USER,
  {
    id: 'u1',
    username: 'arjun.codes',
    displayName: 'Arjun Mehta',
    avatarUrl: '',
    bio: 'Systems engineer. Open source maintainer.',
    level: 14,
    totalXp: 18920,
    weeklyXp: 1240,
    monthlyXp: 5400,
    rank: 'Master',
    streak: 41,
    skillsCompleted: 22,
    skillsInProgress: 4,
    joinedAt: isoDaysAgo(540),
    achievements: ACHIEVEMENTS,
  },
  {
    id: 'u2',
    username: 'mira.design',
    displayName: 'Mira Chen',
    avatarUrl: '',
    bio: 'Product designer obsessed with motion.',
    level: 12,
    totalXp: 14350,
    weeklyXp: 890,
    monthlyXp: 4120,
    rank: 'Expert',
    streak: 27,
    skillsCompleted: 18,
    skillsInProgress: 2,
    joinedAt: isoDaysAgo(480),
    achievements: ACHIEVEMENTS,
  },
  {
    id: 'u3',
    username: 'sam.sec',
    displayName: 'Sam Okafor',
    avatarUrl: '',
    bio: 'Security researcher. CTF enjoyer.',
    level: 11,
    totalXp: 11200,
    weeklyXp: 720,
    monthlyXp: 3380,
    rank: 'Advanced',
    streak: 19,
    skillsCompleted: 15,
    skillsInProgress: 3,
    joinedAt: isoDaysAgo(420),
    achievements: ACHIEVEMENTS,
  },
  {
    id: 'u4',
    username: 'lena.ai',
    displayName: 'Lena Kowalski',
    avatarUrl: '',
    bio: 'ML engineer building things that learn.',
    level: 10,
    totalXp: 9840,
    weeklyXp: 950,
    monthlyXp: 3010,
    rank: 'Expert',
    streak: 33,
    skillsCompleted: 14,
    skillsInProgress: 5,
    joinedAt: isoDaysAgo(390),
    achievements: ACHIEVEMENTS,
  },
  {
    id: 'u5',
    username: 'dev_kartik',
    displayName: 'Kartik Shah',
    avatarUrl: '',
    bio: 'Game dev, shader enthusiast.',
    level: 9,
    totalXp: 8400,
    weeklyXp: 560,
    monthlyXp: 2650,
    rank: 'Expert',
    streak: 8,
    skillsCompleted: 12,
    skillsInProgress: 2,
    joinedAt: isoDaysAgo(350),
    achievements: ACHIEVEMENTS,
  },
  {
    id: 'u6',
    username: 'zoe.builds',
    displayName: 'Zoe Alvarez',
    avatarUrl: '',
    bio: 'Building small open-source tools.',
    level: 7,
    totalXp: 4980,
    weeklyXp: 430,
    monthlyXp: 1820,
    rank: 'Advanced',
    streak: 11,
    skillsCompleted: 6,
    skillsInProgress: 4,
    joinedAt: isoDaysAgo(300),
    achievements: ACHIEVEMENTS,
  },
  {
    id: 'u7',
    username: 'felix.ship',
    displayName: 'Felix Braun',
    avatarUrl: '',
    bio: 'DevOps by day, homelab by night.',
    level: 5,
    totalXp: 2640,
    weeklyXp: 310,
    monthlyXp: 980,
    rank: 'Skilled',
    streak: 5,
    skillsCompleted: 3,
    skillsInProgress: 2,
    joinedAt: isoDaysAgo(210),
    achievements: ACHIEVEMENTS,
  },
]

export function userById(id: string): User {
  return MOCK_USERS.find((u) => u.id === id) ?? CURRENT_USER
}
