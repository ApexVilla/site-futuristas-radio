export interface Course {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image?: string;
  rating?: number;
  students?: number;
  benefits?: string[];
  learningOutcomes?: string[];
  pensum?: string[];
  observations?: string[];
  price?: number;
  isPromo?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export type CommentType = 'sugerencia' | 'duda' | 'comentario';

export interface Comment {
  id: string;
  author_name: string;
  content: string;
  type: CommentType;
  created_at: string;
}

export interface Graduate {
  id: string;
  name: string;
  courseId: string;
  image?: string;
  graduationDate: string;
  comment?: string;
}