export type Gender = 'boy' | 'girl';

export type ArtStyle = 
  | '3D Pixar / Disney'
  | 'Нежная акварель'
  | 'Аниме Миядзаки'
  | 'Пластилиновая анимация'
  | 'Уютная гуашь'
  | 'Советская классика (Сутеев)';

export type SceneTheme = 
  | 'bedroom' 
  | 'cosmic' 
  | 'fantasy' 
  | 'forest' 
  | 'cozy' 
  | 'underwater' 
  | 'adventure';

export interface Chapter {
  chapterNumber: number;
  title: string;
  text: string;
  dialogueHighlight: string;
  illustrationPrompt: string;
  sceneTheme?: SceneTheme;
  imageUrl?: string;
}

export interface Story {
  id: string;
  title: string;
  synopsis: string;
  moralLesson: string;
  readingTime: string;
  sleepLullabyEnding?: string;
  childName: string;
  childAge: number;
  gender: Gender;
  theme: string;
  moral: string;
  characterTrait: string;
  favoriteToy: string;
  artStyle: ArtStyle;
  chapters: Chapter[];
  createdAt: string;
  likesCount?: number;
  authorName?: string;
  authorCity?: string;
  coverImage?: string;
  isAiGenerated?: boolean;
}

export interface ChildBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedDate?: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  avatar: string;
  favoriteToy: string;
  characterTrait: string;
  favoriteThemes: string[];
  totalStoriesRead: number;
  totalMinutesRead: number;
  badges: ChildBadge[];
}

export interface StoryCreationParams {
  childName: string;
  childAge: number;
  gender: Gender;
  theme: string;
  moral: string;
  characterTrait: string;
  favoriteToy: string;
  artStyle: ArtStyle;
  length: 'quick' | 'standard' | 'grand';
  format: 'book' | 'video' | 'audio';
}
