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

/**
 * Foto real de entrega de certificado. Por decisión del dueño (28/10/2026) las fotos se
 * publican sin nombres: no se identifica a nadie (ni en el texto ni en el alt).
 */
export interface GraduatePhoto {
  id: string;
  image: string;
  imageAlt: string;
}

/**
 * Testimonio real de un egresado, publicado solo con su autorización.
 * La sección de testimonios no aparece mientras la lista esté vacía.
 */
export interface Testimonial {
  id: string;
  name: string;
  course: string;
  text: string;
  image?: string;
  imageAlt?: string;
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
}