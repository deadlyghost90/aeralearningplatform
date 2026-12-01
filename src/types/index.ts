// Core entity types for Aera Learning Platform.
// Kept separate from UI so future backend services can reuse them.

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  level: number;
  totalXp: number;
  weeklyXp: number;
  monthlyXp: number;
  rank: Rank;
  streak: number;
  skillsCompleted: number;
  skillsInProgress: number;
  joinedAt: string;
  achievements: Achievement[];
}

export type Rank =
  | 'Beginner'
  | 'Explorer'
  | 'Apprentice'
  | 'Skilled'
  | 'Advanced'
  | 'Expert'
  | 'Master'
  | 'Grandmaster'
  | 'Aera Elite';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
  earned: boolean;
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  type: 'video' | 'reading' | 'practice';
  videoUrl?: string;
  completed: boolean;
}

export interface Skill {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: string;
  difficulty: Difficulty;
  estimatedTime: string;
  xpReward: number;
  requirements: string[];
  objectives: string[];
  prerequisites: string[];
  chapters: Chapter[];
  thumbnailUrl: string;
  gradient: string;
  icon: string;
  creator: Creator;
  relatedSkillIds: string[];
  toolIds: string[];
  featured?: boolean;
  trending?: boolean;
  addedAt: string;
  views: number;
  learners: number;
}

export interface VideoTutorial {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  provider: 'youtube' | 'vimeo' | 'unknown';
  thumbnailUrl: string;
  duration: string;
  views: number;
  publishedAt: string;
  category: string;
  difficulty: Difficulty;
  relatedSkillIds: string[];
  tags: string[];
  creator: Creator;
  featured?: boolean;
  trending?: boolean;
}

export interface Creator {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  social: { label: string; url: string }[];
  totalXp: number;
  rank: string;
  followers: number;
  tutorialViews: number;
  skillsPublished: number;
  tutorialsPublished: number;
  engagement: number;
  achievements: Achievement[];
  verified: boolean;
}

export interface CommunityPost {
  id: string;
  author: User;
  content: string;
  imageUrl?: string;
  likes: number;
  likedByMe: boolean;
  comments: Comment[];
  postedAt: string;
  skillId?: string;
  isAnnouncement?: boolean;
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  postedAt: string;
  likes: number;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  kind: 'channel' | 'dm';
  name: string;
  description?: string;
  members: User[];
  messages: Message[];
  unread: number;
  online: number;
  icon?: string;
}

export interface OpenSourceTool {
  id: string;
  name: string;
  description: string;
  repoUrl: string;
  docsUrl?: string;
  relatedSkillIds: string[];
  install: string;
  license: string;
  thumbnailUrl?: string;
  stars: number;
  language: string;
}

export type NotificationType =
  | 'xp'
  | 'rank'
  | 'follower'
  | 'comment'
  | 'tutorial'
  | 'skill'
  | 'community'
  | 'achievement';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  link?: string;
}

export interface XpTransaction {
  id: string;
  amount: number;
  reason: string;
  skillId?: string;
  timestamp: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  target: number;
  progress: number;
  rewardXp: number;
  period: 'daily' | 'weekly';
  claimed: boolean;
  icon: string;
}

export interface LeaderboardEntry {
  user: User;
  xp: number;
}
