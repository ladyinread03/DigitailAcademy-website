export type Priority = "must-know" | "good-to-know" | null;

export interface Lesson {
  articleId: string;
  title: string;
  roles: Record<string, Priority>;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Phase {
  id: number;
  title: string;
  description: string;
  modules: Module[];
}

export interface ArticleFull {
  id: string;
  title: string;
  description: string;
  body: string;
  parentId: number | null;
  parentType: string | null;
  state: string;
  url: string | null;
}

export interface UserProgress {
  completedLessons: string[];
  currentRole: string;
}
