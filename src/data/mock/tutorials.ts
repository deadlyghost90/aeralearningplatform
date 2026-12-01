import type { VideoTutorial } from '@/types'
import { MOCK_CREATORS } from '@/data/mock/creators'
import { isoDaysAgo } from '@/utils/format'
import { detectProvider } from '@/utils/video'

const C = MOCK_CREATORS

function tutorial(
  id: string,
  title: string,
  description: string,
  url: string,
  duration: string,
  views: number,
  publishedDaysAgo: number,
  category: string,
  difficulty: VideoTutorial['difficulty'],
  relatedSkillIds: string[],
  tags: string[],
  creator: number,
  flags?: { featured?: boolean; trending?: boolean }
): VideoTutorial {
  return {
    id,
    title,
    description,
    videoUrl: url,
    provider: detectProvider(url),
    thumbnailUrl: '',
    duration,
    views,
    publishedAt: isoDaysAgo(publishedDaysAgo),
    category,
    difficulty,
    relatedSkillIds,
    tags,
    creator: C[creator],
    ...flags,
  }
}

export const TUTORIALS: VideoTutorial[] = [
  tutorial(
    'v1',
    'React in 100 Seconds — and the 100 Hours After',
    'A fast tour of modern React, then the deep patterns that matter once your app grows.',
    'https://www.youtube.com/watch?v=RKNLJ8V36l0',
    '18:24',
    124000,
    30,
    'Web Development',
    'Intermediate',
    ['s1'],
    ['react', 'typescript', 'frontend'],
    0,
    { featured: true, trending: true }
  ),
  tutorial(
    'v2',
    'Design Tokens Explained',
    'How serious teams build a single source of truth for color, spacing, and type.',
    'https://vimeo.com/105056015',
    '14:02',
    48200,
    14,
    'UI/UX Design',
    'Beginner',
    ['s2'],
    ['design-systems', 'css', 'tokens'],
    1,
    { featured: true }
  ),
  tutorial(
    'v3',
    'Backpropagation, Intuitively',
    'Visualize how neural networks learn, no black boxes.',
    'https://www.youtube.com/watch?v=aircAruvnKk',
    '38:11',
    210000,
    90,
    'AI & Machine Learning',
    'Advanced',
    ['s3'],
    ['ml', 'deeplearning', 'gradients'],
    2,
    { trending: true }
  ),
  tutorial(
    'v4',
    'Build a RAG Pipeline That Actually Works',
    'Retrieval, chunking, and evaluation — a complete working system you can run.',
    'https://www.youtube.com/watch?v=dQ45DdQg9zA',
    '42:35',
    98400,
    10,
    'AI & Machine Learning',
    'Advanced',
    ['s4'],
    ['llm', 'rag', 'agents'],
    2,
    { featured: true, trending: true }
  ),
  tutorial(
    'v5',
    'The Game Loop, Frame by Frame',
    'What really happens every frame in a browser game.',
    'https://www.youtube.com/watch?v=dQ45DdQg9zA',
    '21:48',
    34100,
    60,
    'Game Development',
    'Intermediate',
    ['s6'],
    ['gamedev', 'javascript', 'canvas'],
    4
  ),
  tutorial(
    'v6',
    'Editing for Momentum',
    'How pacing holds attention — with real examples from trailers.',
    'https://vimeo.com/76979871',
    '26:10',
    41700,
    45,
    'Video Editing',
    'Beginner',
    ['s5'],
    ['editing', 'pacing', 'story'],
    1
  ),
  tutorial(
    'v7',
    'Threat Model a Feature in 30 Minutes',
    'A repeatable method for finding the risks that actually matter.',
    'https://www.youtube.com/watch?v=dQ45DdQg9zA',
    '19:55',
    28900,
    20,
    'Cybersecurity',
    'Intermediate',
    ['s7'],
    ['security', 'threat-modeling'],
    3,
    { trending: true }
  ),
  tutorial(
    'v8',
    'Your First Open Source Contribution',
    'From forking to a merged pull request, step by step.',
    'https://www.youtube.com/watch?v=dQ45DdQg9zA',
    '16:20',
    33500,
    7,
    'Open Source Development',
    'Beginner',
    ['s8'],
    ['open-source', 'git', 'contribution'],
    4,
    { featured: true }
  ),
]

export function tutorialById(id: string): VideoTutorial | undefined {
  return TUTORIALS.find((t) => t.id === id)
}
