/** Tema do pensum oficial; `detail` é a observação que a academia põe entre parênteses. */
export interface PensumItem {
  title: string;
  detail?: string;
}

/**
 * Curso do catálogo oficial enviado pelo dono em 29/10/2026. Só entra o que a
 * academia informou: sem preço, duração, horas, número de alunos nem notas
 * (preço e datas são consultados pelo WhatsApp). Todos os cursos são
 * comunicados como 100% online (lib/site.ts, COURSE_MODALITY).
 */
export interface Course {
  id: string;
  /** Final da URL /cursos/<slug>. As URLs já indexadas não mudam. */
  slug: string;
  /** Nome oficial sem o "Curso de" inicial: a página mostra "Curso de {title}". */
  title: string;
  /** "Nivel 1" / "Nivel 2" nos cursos que a academia organiza por níveis. */
  level?: string;
  /** Resumo do cartão da home e do llms.txt. */
  description: string;
  /** Parágrafos de "¿De qué se trata el curso?". */
  about: string[];
  /** Áreas tiradas do nome oficial, nos cursos cujo pensum ainda não foi enviado. */
  areas?: string[];
  icon?: string;
  image?: string;
  imageAlt?: string;
  /** Pensum oficial. Sem ele, a página oferece enviá-lo pelo WhatsApp. */
  pensum?: PensumItem[];
  learningOutcomes?: string[];
  observations?: string[];
  /** Forma de dictado, só se a academia informou ("Dictado por materias"). */
  format?: string;
  /** Requisito para se formar, só se a academia informou. */
  finalProject?: string;
  /** Certificação com o nome que a academia usa, só se informada. */
  certification?: string;
  /** <title> da página do curso; com o sufixo do site, até 60 caracteres. */
  seoTitle?: string;
  /** Meta description da página do curso; de 120 a 155 caracteres. */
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
  /** <title> do artigo quando o título visível for longo demais para o Google. */
  seoTitle?: string;
  /** Meta description do artigo quando a descrição visível passar de 155 caracteres. */
  seoDescription?: string;
  /** Data real da última revisão (AAAA-MM-DD). Só preencher se houver revisão. */
  dateModified?: string;
}