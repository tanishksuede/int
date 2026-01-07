export interface User {
  id: string;
  name: string;
  email: string;
  bio?: string;
  avatarUrl?: string;
  role?: string; // "Software Engineer", etc.
  followers: string[]; // User IDs
  following: string[]; // User IDs
  savedPosts: string[]; // Post IDs
  skills: string[];
  isAdmin?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  content: string;
  timestamp: number;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  isAnonymous: boolean;
  company: string;
  role: string;
  title: string;
  content: string;
  questions?: string; // Specific section for questions asked
  timestamp: number;
  likes: string[]; // User IDs
  comments: Comment[];
  reportCount: number;
  tags: string[];
}

export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'system';
  message: string;
  read: boolean;
  timestamp: number;
  relatedId?: string; // Post ID or User ID
}

export enum SortOption {
  LATEST = 'latest',
  TRENDING = 'trending',
}

export interface AnalyticsEvent {
  id: string;
  userId: string | 'guest';
  type: 'page_view' | 'like' | 'comment' | 'share' | 'search' | 'report';
  targetId?: string; // e.g., Post ID or Company Name
  metadata?: Record<string, any>;
  timestamp: number;
}