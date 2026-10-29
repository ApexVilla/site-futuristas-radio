// Nomes dos cursos e links de WhatsApp com o curso na mensagem. Fonte única
// para cartões, página do curso, FAQ, formulário, JSON-LD e llms.txt.

import type { Course } from '../types';
import { whatsappLink } from './site';

/** "Curso de Oratoria y Conferencia"; nos cursos por nível, "Curso de … (Nivel 1)". */
export const courseName = (course: Course): string =>
  `Curso de ${course.title}${course.level ? ` (${course.level})` : ''}`;

/** Rótulo curto para listas e selects: "Nivel 1: Locución, …" ou só o título. */
export const courseLabel = (course: Course): string =>
  course.level ? `${course.level}: ${course.title}` : course.title;

/** Preço e datas não são publicados: o CTA pede ao WhatsApp oficial, com o curso. */
export const coursePriceLink = (course: Course): string =>
  whatsappLink(`Hola! Quisiera consultar el precio y las próximas fechas del ${courseName(course)}.`);

/** Pensum dos cursos que ainda não o têm publicado no site. */
export const coursePensumLink = (course: Course): string =>
  whatsappLink(`Hola! Quisiera recibir el pensum completo del ${courseName(course)}.`);

export const courseEnrollLink = (course: Course): string =>
  whatsappLink(`Hola! Estoy interesado en el ${courseName(course)}. Me gustaría recibir información para inscribirme.`);
