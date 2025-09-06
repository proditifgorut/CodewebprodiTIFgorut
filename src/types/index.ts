export interface Pen {
  id: string;
  title: string;
  description: string;
  html: string;
  css: string;
  javascript: string;
  htmlPreprocessor: 'html' | 'pug' | 'haml' | 'markdown';
  cssPreprocessor: 'css' | 'scss' | 'sass' | 'less' | 'stylus';
  jsPreprocessor: 'javascript' | 'typescript' | 'babel' | 'coffeescript';
  externalLibraries: ExternalLibrary[];
  isPublic: boolean;
  createdAt: Date;
  updatedAt: Date;
  author: User;
  likes: number;
  views: number;
  forks: number;
}

export interface ExternalLibrary {
  id: string;
  name: string;
  url: string;
  type: 'css' | 'js';
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar: string;
  isPro: boolean;
  pens: Pen[];
  following: string[];
  followers: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  files: ProjectFile[];
  isPublic: boolean;
  author: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectFile {
  id: string;
  name: string;
  path: string;
  content: string;
  type: 'file' | 'directory';
}

export type EditorLayout = 'top' | 'left' | 'right';
