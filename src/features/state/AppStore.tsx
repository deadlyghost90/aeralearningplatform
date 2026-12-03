import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type {
  AppNotification,
  CommunityPost,
  Conversation,
  Challenge,
  XpTransaction,
} from '@/types'
import { CURRENT_USER } from '@/data/mock/users'
import { POSTS } from '@/data/mock/community'
import { CONVERSATIONS } from '@/data/mock/community'
import { NOTIFICATIONS } from '@/data/mock/notifications'
import { loadJSON, saveJSON } from '@/services/storage'
import { useAuth } from '@/features/auth/AuthContext'
import { firestoreDb } from '@/services/firebase'
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'

export interface PublishedItem {
  id: string;
  kind: 'skill' | 'tutorial' | 'tool';
  title: string;
  status: 'draft' | 'published' | 'pending';
  updatedAt: string;
  subtitle?: string;
}

interface PersistedState {
  xp: number;
  xpLog: XpTransaction[];
  lessonProgress: Record<string, string[]>;
  claimedChallenges: string[];
  challengeProgress: Record<string, number>;
  notifications: AppNotification[];
  posts: CommunityPost[];
  conversations: Conversation[];
  savedTutorials: string[];
  followedCreators: string[];
  published: PublishedItem[];
  recentSearches: string[];
  watchedTutorials: string[];
}

const initialState: PersistedState = {
  xp: 0,
  xpLog: [],
  lessonProgress: {},
  claimedChallenges: ['wc4'],
  challengeProgress: { wc1: 1, wc3: 2, dc1: 1 },
  notifications: NOTIFICATIONS,
  posts: POSTS,
  conversations: CONVERSATIONS,
  savedTutorials: [],
  followedCreators: [],
  published: [
    {
      id: 'pub1',
      kind: 'skill',
      title: 'React TypeScript Mastery',
      status: 'published',
      updatedAt: new Date(Date.now() - 12 * 864e5).toISOString(),
      subtitle: 'Web Development',
    },
    {
      id: 'pub2',
      kind: 'tutorial',
      title: 'Design Tokens Explained',
      status: 'published',
      updatedAt: new Date(Date.now() - 6 * 864e5).toISOString(),
      subtitle: 'UI/UX Design',
    },
    {
      id: 'pub3',
      kind: 'tool',
      title: 'recoil-lite',
      status: 'published',
      updatedAt: new Date(Date.now() - 30 * 864e5).toISOString(),
      subtitle: 'Client state for React',
    },
    {
      id: 'pub4',
      kind: 'skill',
      title: 'Practical WebAssembly',
      status: 'draft',
      updatedAt: new Date(Date.now() - 2 * 864e5).toISOString(),
      subtitle: 'Programming',
    },
  ],
  recentSearches: ['react', 'llm evals'],
  watchedTutorials: ['v3', 'v1'],
}

interface AppStore extends PersistedState {
  currentUser: typeof CURRENT_USER;
  addXp: (amount: number, reason: string, skillId?: string) => void;
  toggleLesson: (skillId: string, lessonId: string) => boolean;
  claimChallenge: (c: Challenge) => void;
  bumpChallenge: (id: string, by?: number) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  pushNotification: (n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => void;
  togglePostLike: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  sendMessage: (convId: string, content: string) => void;
  markConversationRead: (convId: string) => void;
  toggleSavedTutorial: (id: string) => void;
  markTutorialWatched: (id: string) => void;
  toggleFollowCreator: (id: string) => void;
  addPublished: (item: Omit<PublishedItem, 'id' | 'updatedAt'>) => void;
  updatePublished: (id: string, patch: Partial<PublishedItem>) => void;
  removePublished: (id: string) => void;
  addRecentSearch: (q: string) => void;
  clearRecentSearches: () => void;
  resetDemo: () => void;
}

const AppContext = createContext<AppStore | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [state, setState] = useState<PersistedState>(initialState)
  const syncReady = useRef(false)
  const lastSyncedState = useRef('')

  useEffect(() => {
    syncReady.current = false
    lastSyncedState.current = ''
    if (!user) {
      setState(initialState)
      return
    }

    const uid = user.uid
    const cacheKey = `app:${uid}`
    const cachedState = loadJSON<PersistedState>(cacheKey, initialState)
    setState(cachedState)
    const stateDocument = doc(firestoreDb, 'users', uid, 'appState', 'current')

    return onSnapshot(stateDocument, (snapshot) => {
      if (snapshot.exists() && snapshot.data().data) {
        const remoteState = snapshot.data().data as PersistedState
        const signature = JSON.stringify(remoteState)
        lastSyncedState.current = signature
        syncReady.current = true
        saveJSON(cacheKey, remoteState)
        setState(remoteState)
        return
      }

      // Seed a first-time account from its private local cache, never from another user.
      const signature = JSON.stringify(cachedState)
      lastSyncedState.current = signature
      syncReady.current = true
      void setDoc(stateDocument, { data: cachedState, updatedAt: serverTimestamp() })
        .catch((error) => console.error('Unable to initialize learner data in Firestore.', error))
    }, (error) => {
      syncReady.current = false
      console.error('Live learner data sync is unavailable; local cache remains usable.', error)
    })
  }, [user?.uid])

  useEffect(() => {
    if (!user) return
    const cacheKey = `app:${user.uid}`
    saveJSON(cacheKey, state)
    if (!syncReady.current) return

    const signature = JSON.stringify(state)
    if (signature === lastSyncedState.current) return
    const stateDocument = doc(firestoreDb, 'users', user.uid, 'appState', 'current')
    const timer = window.setTimeout(() => {
      lastSyncedState.current = signature
      void setDoc(stateDocument, { data: state, updatedAt: serverTimestamp() }, { merge: true })
        .catch((error) => console.error('Unable to save learner data to Firestore.', error))
    }, 450)
    return () => window.clearTimeout(timer)
  }, [state, user?.uid])

  const addXp = useCallback((amount: number, reason: string, skillId?: string) => {
    setState((s) => ({
      ...s,
      xp: s.xp + amount,
      xpLog: [
        { id: `x${Date.now()}`, amount, reason, skillId, timestamp: new Date().toISOString() },
        ...s.xpLog,
      ].slice(0, 50),
      notifications: [
        {
          id: `xn${Date.now()}`,
          type: 'xp' as const,
          title: `+${amount} XP`,
          body: reason,
          createdAt: new Date().toISOString(),
          read: false,
          link: skillId ? `/skills/${skillId}` : '/xp',
        },
        ...s.notifications,
      ],
    }))
  }, [])

  const toggleLesson = useCallback((skillId: string, lessonId: string): boolean => {
    let result = false
    setState((s) => {
      const done = s.lessonProgress[skillId] ?? []
      const isDone = done.includes(lessonId)
      result = !isDone
      return {
        ...s,
        lessonProgress: {
          ...s.lessonProgress,
          [skillId]: isDone ? done.filter((l) => l !== lessonId) : [...done, lessonId],
        },
      }
    })
    return result
  }, [])

  const claimChallenge = useCallback((c: Challenge) => {
    setState((s) => ({
      ...s,
      claimedChallenges: [...s.claimedChallenges, c.id],
      xp: s.xp + c.rewardXp,
      xpLog: [
        {
          id: `x${Date.now()}`,
          amount: c.rewardXp,
          reason: `Challenge reward: ${c.title}`,
          timestamp: new Date().toISOString(),
        },
        ...s.xpLog,
      ].slice(0, 50),
      notifications: [
        {
          id: `xn${Date.now()}`,
          type: 'xp' as const,
          title: `+${c.rewardXp} XP`,
          body: `Challenge complete: ${c.title}`,
          createdAt: new Date().toISOString(),
          read: false,
          link: '/xp',
        },
        ...s.notifications,
      ],
    }))
  }, [])

  const bumpChallenge = useCallback((id: string, by = 1) => {
    setState((s) => ({
      ...s,
      challengeProgress: { ...s.challengeProgress, [id]: Math.min(by >= 0 ? (s.challengeProgress[id] ?? 0) + by : by, 9999) },
    }))
  }, [])

  const markNotificationRead = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }))
  }, [])

  const markAllNotificationsRead = useCallback(() => {
    setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) }))
  }, [])

  const pushNotification = useCallback((n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) => {
    setState((s) => ({
      ...s,
      notifications: [
        { ...n, id: `xn${Date.now()}`, createdAt: new Date().toISOString(), read: false },
        ...s.notifications,
      ],
    }))
  }, [])

  const togglePostLike = useCallback((postId: string) => {
    setState((s) => ({
      ...s,
      posts: s.posts.map((p) =>
        p.id === postId
          ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
          : p
      ),
    }))
  }, [])

  const addComment = useCallback((postId: string, content: string) => {
    setState((s) => ({
      ...s,
      posts: s.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c${Date.now()}`,
                  author: CURRENT_USER,
                  content,
                  postedAt: new Date().toISOString(),
                  likes: 0,
                },
              ],
            }
          : p
      ),
    }))
  }, [])

  const sendMessage = useCallback((convId: string, content: string) => {
    setState((s) => ({
      ...s,
      conversations: s.conversations.map((c) =>
        c.id === convId
          ? {
              ...c,
              unread: 0,
              messages: [...c.messages, { id: `m${Date.now()}`, senderId: 'u-me', content, timestamp: new Date().toISOString() }],
            }
          : c
      ),
    }))
  }, [])

  const markConversationRead = useCallback((convId: string) => {
    setState((s) => ({
      ...s,
      conversations: s.conversations.map((c) => (c.id === convId ? { ...c, unread: 0 } : c)),
    }))
  }, [])

  const toggleSavedTutorial = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      savedTutorials: s.savedTutorials.includes(id)
        ? s.savedTutorials.filter((x) => x !== id)
        : [...s.savedTutorials, id],
    }))
  }, [])

  const markTutorialWatched = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      watchedTutorials: s.watchedTutorials.includes(id)
        ? s.watchedTutorials
        : [...s.watchedTutorials, id],
    }))
  }, [])

  const toggleFollowCreator = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      followedCreators: s.followedCreators.includes(id)
        ? s.followedCreators.filter((x) => x !== id)
        : [...s.followedCreators, id],
    }))
  }, [])

  const addPublished = useCallback((item: Omit<PublishedItem, 'id' | 'updatedAt'>) => {
    setState((s) => ({
      ...s,
      published: [
        { ...item, id: `pub${Date.now()}`, updatedAt: new Date().toISOString() },
        ...s.published,
      ],
    }))
  }, [])

  const updatePublished = useCallback((id: string, patch: Partial<PublishedItem>) => {
    setState((s) => ({
      ...s,
      published: s.published.map((p) =>
        p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p
      ),
    }))
  }, [])

  const removePublished = useCallback((id: string) => {
    setState((s) => ({ ...s, published: s.published.filter((p) => p.id !== id) }))
  }, [])

  const addRecentSearch = useCallback((q: string) => {
    const query = q.trim()
    if (!query) return
    setState((s) => ({
      ...s,
      recentSearches: [query, ...s.recentSearches.filter((x) => x.toLowerCase() !== query.toLowerCase())].slice(0, 8),
    }))
  }, [])

  const clearRecentSearches = useCallback(() => {
    setState((s) => ({ ...s, recentSearches: [] }))
  }, [])

  const resetDemo = useCallback(() => {
    setState(initialState)
  }, [])

  const value = useMemo<AppStore>(
    () => ({
      ...state,
      currentUser: {
        ...CURRENT_USER,
        id: user?.uid ?? CURRENT_USER.id,
        username: user?.email?.split('@')[0] ?? CURRENT_USER.username,
        displayName: user?.displayName || user?.email?.split('@')[0] || CURRENT_USER.displayName,
        avatarUrl: user?.photoURL ?? CURRENT_USER.avatarUrl,
        totalXp: state.xp,
      },
      addXp,
      toggleLesson,
      claimChallenge,
      bumpChallenge,
      markNotificationRead,
      markAllNotificationsRead,
      pushNotification,
      togglePostLike,
      addComment,
      sendMessage,
      markConversationRead,
      toggleSavedTutorial,
      markTutorialWatched,
      toggleFollowCreator,
      addPublished,
      updatePublished,
      removePublished,
      addRecentSearch,
      clearRecentSearches,
      resetDemo,
    }),
    [state, user, addXp, toggleLesson, claimChallenge, bumpChallenge, markNotificationRead, markAllNotificationsRead, pushNotification, togglePostLike, addComment, sendMessage, markConversationRead, toggleSavedTutorial, markTutorialWatched, toggleFollowCreator, addPublished, updatePublished, removePublished, addRecentSearch, clearRecentSearches, resetDemo]
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppStore(): AppStore {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppStore must be used within AppProvider')
  return ctx
}
