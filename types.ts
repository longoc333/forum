export enum ThemeColor {
  GROVE = 'grove', // Green
  BALLAS = 'ballas', // Purple
  VAGOS = 'vagos', // Yellow
  COP = 'cop', // Blue
}

export interface User {
  id: string;
  username: string;
  avatar: string;
  role: 'admin' | 'moderator' | 'member';
  faction?: string;
}

export interface Post {
  id: string;
  title: string;
  author: User;
  category: string;
  content: string;
  likes: number;
  replies: number;
  timestamp: string;
  isPinned?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'admin' | 'system';
  text: string;
  timestamp: Date;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}