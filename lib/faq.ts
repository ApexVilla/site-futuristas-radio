// Preguntas frecuentes de la Homepage: fonte única.
// A mesma lista é exibida em "Preguntas Frecuentes" (components/CommentsSection.tsx)
// e vira o FAQPage do JSON-LD (pages/Homepage.tsx), como o Google exige.
//
// As respostas usam só o que o site já publica: data.ts (pensum, duração,
// horas, modalidade, preço e certificação de cada curso), o rodapé (sede
// central e contatos), a seção "¿Para quién?", o texto de formas de pagamento
// da página de curso e as páginas legais (o formulário só abre o WhatsApp).
// Afirmações ainda não confirmadas pelo dono ficam de fora (sedes em outras
// cidades, docentes UCV/LUZ, validez internacional) — ver
// docs/auditoria-2026-10-28/seo-ia.md.

import { courses } from '../data';
import type { FaqItem } from '../components/CommentList';
import { CONTACT } from './site';
import { leadingNumber } from './format';

export type { FaqItem };

const listJoin = (items: string[]): string =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join('; ')} y ${items[items.length - 1]}`;

const range = (values: (number | null)[]): [number, number] => {
  const nums = values.filter((v): v is number => typeof v === 'number');
  return [Math.min(...nums), Math.max(...nums)];
};

const [minWeeks, maxWeeks] = range(courses.map(c => leadingNumber(c.duration)));
const [minHours, maxHours] = range(courses.map(c => leadingNumber(c.hours)));
const [minPrice, maxPrice] = range(courses.map(c => (typeof c.price === 'number' ? c.price : null)));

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
    id: 'aprendizaje',
    topic: 'Locución',
    tone: 'blue',
    question: '¿Qué se aprende en un curso de locución?',
    answer:
      'En el curso de Locución Profesional trabajas la respiración diafragmática y el apoyo vocal, la dicción y la vocalización, ' +
      'la voz comercial para spots publicitarios e institucionales, la lectura en frío, la improvisación al micrófono y la ética del locutor ' +
      'con la legislación de medios en Venezuela, con prácticas en cabina y corrección individual de tus audios.',
  },
  {
    id: 'duracion',
    topic: 'Duración',
    tone: 'blue',
    question: '¿Cuánto dura la formación?',
    answer:
      `Depende del programa: entre ${minWeeks} y ${maxWeeks} semanas, de ${minHours} a ${maxHours} horas académicas. ` +
      `${listJoin(courses.map(c => `${c.title}: ${c.duration?.toLowerCase()} (${c.hours?.toLowerCase()})`))}.`,
  },
  {
    id: 'modalidades',
    topic: 'Modalidades',
    tone: 'blue',
    question: '¿Qué modalidades ofrece la academia?',
    answer:
      'Clases presenciales en cabinas equipadas y clases online. ' +
      `${listJoin(courses.map(c => `${c.title}: ${c.modality?.toLowerCase()}`))}.`,
  },
  {
    id: 'sedes',
    topic: 'Sedes',
    tone: 'blue',
    question: '¿Dónde se dictan las clases?',
    answer:
      'Según el curso, de forma presencial u online. La sede central está en La Campiña, Caracas, con cabinas de grabación equipadas. ' +
      'Confirma por WhatsApp la disponibilidad presencial en tu ciudad.',
  },
  {
    id: 'inversion',
    topic: 'Inversión',
    tone: 'yellow',
    question: '¿Cuánto cuesta un curso?',
    answer:
      `La inversión publicada va de ${minPrice} a ${maxPrice} USD según el programa: ` +
      `${listJoin(courses.map(c => `${c.title}, ${c.price} USD`))}. ` +
      'Los precios publicados son referenciales: el monto final se confirma al inscribirte.',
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
      'Sí. Cada programa indica su certificación al culminar: ' +
      `${listJoin(courses.map(c => `${c.title}, ${c.certificateType}`))}.`,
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
