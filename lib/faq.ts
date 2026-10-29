// Preguntas frecuentes de la Homepage: fonte única.
// A mesma lista é exibida em "Preguntas Frecuentes" (components/CommentsSection.tsx)
// e vira o FAQPage do JSON-LD (pages/Homepage.tsx), como o Google exige.
//
// As respostas usam só o que o site publica: o catálogo oficial de 29/10/2026
// em data.ts (nomes, níveis, pensum do Nivel 1, certificação do curso de
// oratória), a modalidade 100% online, a seção "¿Para quién?", as formas de
// pagamento da página de curso e as páginas legais (o formulário só abre o
// WhatsApp). Preço, duração e horas não são publicados: a resposta manda ao
// WhatsApp. Afirmações não confirmadas pelo dono ficam de fora (docentes
// UCV/LUZ, validez internacional) — ver docs/auditoria-2026-10-28/seo-ia.md.

import { courses } from '../data';
import type { FaqItem } from '../components/CommentList';
import { CONTACT, COURSE_MODALITY } from './site';
import { courseName } from './courses';

export type { FaqItem };

const listJoin = (items: string[]): string =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join('; ')} y ${items[items.length - 1]}`;

const nivel1 = courses.find(c => c.slug === 'locucion-profesional');
const certified = courses.filter(c => c.certification);

export const homeFaqs: FaqItem[] = [
  {
    id: 'inscripciones',
    topic: 'Inscripciones',
    tone: 'orange',
    question: '¿Cuándo abren las inscripciones?',
    answer:
      `Las fechas de inicio, los horarios y los cupos de cada curso se confirman por WhatsApp (${CONTACT.whatsappDisplay}). ` +
      `Escríbenos con el curso que te interesa, desde el botón «Inscríbete», este formulario o el correo ${CONTACT.email}, ` +
      'y te enviaremos la información vigente y los pasos de inscripción.',
  },
  {
    id: 'cursos',
    topic: 'Cursos',
    tone: 'blue',
    question: '¿Qué cursos ofrece la academia?',
    // Os nomes oficiais já têm "y"; o último item vem depois de "; y" para não ficar ambíguo.
    answer: `La academia ofrece estos cursos, todos ${COURSE_MODALITY}: ${courses.slice(0, -1).map(courseName).join('; ')}; y ${courseName(courses[courses.length - 1])}.`,
  },
  {
    id: 'aprendizaje',
    topic: 'Locución',
    tone: 'blue',
    question: '¿Qué se aprende en un curso de locución?',
    answer:
      `En el ${nivel1 ? courseName(nivel1) : 'curso de locución'} aprendes locución, oratoria y dicción; a corregir las inadecuaciones léxicas ` +
      'y a usar conectores al hablar; la improvisación, las identificaciones de la radio y la lectura correcta; periodismo y narración de noticias; ' +
      'a redactar y grabar spots publicitarios para radio y a producir programas de radio; ética del locutor y legislación de la radio en Venezuela. ' +
      'Tú realizas las prácticas y el profesor las corrige.',
  },
  {
    id: 'modalidad',
    topic: 'Modalidad',
    tone: 'blue',
    question: '¿Dónde se dictan las clases?',
    answer:
      `Las clases son ${COURSE_MODALITY}, así que puedes estudiar desde cualquier ciudad de Venezuela o de Latinoamérica. ` +
      'En el Nivel 1 recibes en digital la guía de cada materia, audios con la explicación de cada punto y ejemplos grabados por el profesor ' +
      'Jhonny Gutiérrez, videos explicativos y diapositivas.',
  },
  {
    id: 'duracion',
    topic: 'Duración',
    tone: 'blue',
    question: '¿Cuánto dura la formación?',
    answer:
      'La duración, los horarios y las próximas fechas de cada curso te los confirmamos por WhatsApp. ' +
      'El Nivel 1 se dicta por materias y termina con un proyecto final de 2 asignaciones que el alumno realiza y entrega para graduarse.',
  },
  {
    id: 'inversion',
    topic: 'Inversión',
    tone: 'yellow',
    question: '¿Cuánto cuesta un curso?',
    answer:
      `El precio de cada curso y las próximas fechas te los enviamos por WhatsApp (${CONTACT.whatsappDisplay}): ` +
      'escríbenos con el nombre del curso que te interesa.',
  },
  {
    id: 'pagos',
    topic: 'Pagos',
    tone: 'yellow',
    question: '¿Qué formas de pago aceptan?',
    answer: 'Transferencias nacionales, divisas en efectivo, Pago Móvil, Binance Pay y Zelle.',
  },
  {
    id: 'certificacion',
    topic: 'Certificación',
    tone: 'orange',
    question: '¿Los cursos otorgan certificado?',
    answer:
      `${listJoin(certified.map(c => `El ${courseName(c)} otorga ${c.certification}`))}. ` +
      'En el Nivel 1, para graduarte realizas y entregas 2 asignaciones como proyecto final. ' +
      'Te confirmamos por WhatsApp la certificación de cada curso.',
  },
  {
    id: 'edad',
    topic: 'Requisitos',
    tone: 'orange',
    question: '¿Desde qué edad se puede estudiar?',
    answer:
      'La academia recibe a jóvenes desde los 14 años, a adultos sin límite de edad, a profesionales que quieren elevar su carrera y al público en general.',
  },
  {
    id: 'privacidad',
    topic: 'Privacidad',
    tone: 'blue',
    question: '¿Se publica en esta página lo que escribo?',
    answer: 'No. El formulario solo prepara tu mensaje para WhatsApp: no se guarda ni se publica en el sitio, y te respondemos de forma privada.',
  },
];
