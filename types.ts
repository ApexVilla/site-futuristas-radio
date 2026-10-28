export interface Course {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image?: string;
  imageAlt?: string;
  rating?: number;
  students?: number;
  benefits?: string[];
  learningOutcomes?: string[];
  pensum?: string[];
  observations?: string[];
  price?: number;
  isPromo?: boolean;
  duration?: string;
  modality?: string;
  hours?: string;
  certificateType?: string;
  slug: string;
  seoKeywords?: string;
  /** <title> da página do curso (sem o nome do site); até ~37 caracteres. */
  seoTitle?: string;
  /** Meta description da página do curso; 120–155 caracteres. */
  seoDescription?: string;
}

export interface NavItem {
  label: string;
  href: string;
  isExternalSPA?: boolean;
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
  imageAlt?: string;
  graduationDate: string;
  comment?: string;
  rating?: number;
  role?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image: string;
  imageAlt?: string;
  readTime: string;
  keywords: string;
  /** <title> do artigo quando o título visível for longo demais para o Google. */
  seoTitle?: string;
  /** Meta description do artigo quando a descrição visível passar de 155 caracteres. */
  seoDescription?: string;
  /** Data real da última revisão (AAAA-MM-DD). Só preencher se houver revisão. */
  dateModified?: string;
}