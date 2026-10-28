// Links internos entre blog e cursos: cada artigo aponta para o curso do seu
// tema e cada curso lista os artigos relacionados.

import { blogPosts, courses } from '../data';
import type { BlogPost, Course } from '../types';

/** Categoria do artigo → curso mais próximo. */
const CATEGORY_COURSE: Record<string, string> = {
  'locución': 'locucion-profesional',
  'voz': 'locucion-profesional',
  'oratoria': 'oratoria',
  'podcast': 'podcast',
  'radio': 'produccion-radial',
};

/** Curso → categorias de artigo mais relevantes, em ordem. */
const COURSE_CATEGORIES: Record<string, string[]> = {
  'locucion-profesional': ['locución', 'voz', 'radio'],
  'oratoria': ['oratoria', 'voz'],
  'produccion-radial': ['radio', 'locución', 'podcast'],
  'podcast': ['podcast', 'radio'],
  'comunicacion-digital': ['podcast', 'oratoria', 'radio'],
};

export const courseForPost = (post: BlogPost): Course => {
  const slug = CATEGORY_COURSE[post.category.toLowerCase()] || 'comunicacion-digital';
  return courses.find(c => c.slug === slug) || courses[0];
};

/** Artigos do mesmo tema primeiro, completando com os demais. */
export const relatedPostsForPost = (post: BlogPost, limit = 3): BlogPost[] => {
  const others = blogPosts.filter(p => p.slug !== post.slug);
  const sameCourse = others.filter(p => courseForPost(p).slug === courseForPost(post).slug);
  const rest = others.filter(p => !sameCourse.includes(p));
  return [...sameCourse, ...rest].slice(0, limit);
};

export const postsForCourse = (course: Course, limit = 3): BlogPost[] => {
  const categories = COURSE_CATEGORIES[course.slug] || [];
  const ranked = categories.flatMap(cat => blogPosts.filter(p => p.category.toLowerCase() === cat));
  return Array.from(new Set(ranked)).slice(0, limit);
};
