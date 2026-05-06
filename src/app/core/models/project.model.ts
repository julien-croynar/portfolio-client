export type ProjectCategory = 'APPS' | 'GAMES' | 'OTHER';
export interface MediaItem {
  type: 'image' | 'video';
  url: string;
}
export interface ProjectModel {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  date: string;
  stack: string[];
  features: string[];
  medias: MediaItem[];
  category: ProjectCategory;
  gitHubUrl: string;
  demoUrl: string;
}
