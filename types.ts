
export enum AppTab {
  MENU = 'menu',
  GAMES = 'games',
  QUIZ = 'quiz',
  REWARDS = 'rewards',
  SHARE = 'share',
  HASANAT = 'hasanat'
}

export interface User {
  name: string;
  birthday: string; // MM-DD
  gender: 'male' | 'female';
  stars: number;
  hasanat: number;
  orderCount: number;
  badges: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  nameAr: string;
  price: number;
  stars: number;
  hasanat: number;
  image: string;
  category: 'bowl' | 'sandwich' | 'pizza' | 'drink';
  isHealthy: boolean;
  description: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
