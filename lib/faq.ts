// Perguntas frequentes da Homepage. A mesma lista alimenta a seção visível
// (components/FAQ.tsx) e o FAQPage do JSON-LD, como o Google exige.
// As respostas usam só o que o site já publica: data.ts (duração, horas,
// modalidade, preço, certificação de cada curso), o rodapé (sede central,
// contatos), a seção "¿Para quién?" e o texto de formas de pagamento da
// página de curso. Nada de políticas novas.

import { courses } from '../data';
import { CONTACT } from './site';
import { leadingNumber } from './format';

export interface FaqItem {
  question: string;
  answer: string;
  /** Link interno opcional exibido ao fim da resposta visível. */
  link?: { to: string; label: string };
}

const listJoin = (items: string[]): string =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join('; ')} y ${items[items.length - 1]}`;

const range = (values: (number | null)[]): [number, number] => {
  const nums = values.filter((v): v is number => typeof v === 'number');
  return [Math.min(...nums), Math.max(...nums)];
};

const locucion = courses.find(c => c.slug === 'locucion-profesional');
const [minWeeks, maxWeeks] = range(courses.map(c => leadingNumber(c.duration)));
const [minHours, maxHours] = range(courses.map(c => leadingNumber(c.hours)));
const [minPrice, maxPrice] = range(courses.map(c => (typeof c.price === 'number' ? c.price : null)));

export const homeFaqs: FaqItem[] = [
  ...(locucion
    ? [{
        question: '¿Qué se aprende en un curso de locución?',
        answer:
          'En el curso de Locución Profesional trabajas la respiración diafragmática y el apoyo vocal, la dicción y la vocalización, ' +
          'la voz comercial para spots publicitarios e institucionales, la lectura en frío, la improvisación al micrófono y la ética del locutor ' +
          'con la legislación de medios en Venezuela, con prácticas en cabina y corrección individual de tus audios.',
        link: { to: `/cursos/${locucion.slug}`, label: 'Ver el curso de Locución Profesional' },
      }]
    : []),
  {
    question: '¿Cuánto dura la formación?',
    answer:
      `Depende del programa: entre ${minWeeks} y ${maxWeeks} semanas, de ${minHours} a ${maxHours} horas académicas. ` +
      `${listJoin(courses.map(c => `${c.title}: ${c.duration?.toLowerCase()} (${c.hours?.toLowerCase()})`))}.`,
  },
  {
    question: '¿Qué modalidades ofrece la academia?',
    answer:
      'Clases presenciales en cabinas equipadas y clases online. ' +
      `${listJoin(courses.map(c => `${c.title}: ${c.modality?.toLowerCase()}`))}.`,
  },
  {
    question: '¿Dónde se dictan las clases presenciales?',
    answer:
      'La sede central está en La Campiña, Caracas, con cabinas de grabación equipadas para las clases presenciales. ' +
      'También puedes estudiar en modalidad online desde cualquier lugar.',
  },
  {
    question: '¿Cuánto cuesta un curso?',
    answer:
      `La inversión publicada va de ${minPrice} a ${maxPrice} USD según el programa: ` +
      `${listJoin(courses.map(c => `${c.title}, ${c.price} USD`))}. ` +
      'Aceptamos transferencias nacionales, divisas en efectivo, Pago Móvil, Binance Pay y Zelle.',
  },
  {
    question: '¿Los cursos otorgan certificado?',
    answer:
      'Sí. Cada programa indica su certificación al culminar: ' +
      `${listJoin(courses.map(c => `${c.title}, ${c.certificateType}`))}.`,
  },
  {
    question: '¿Desde qué edad se puede estudiar?',
    answer:
      'La academia recibe a jóvenes desde los 14 años, a adultos sin límite de edad, a profesionales que quieren elevar su carrera y al público en general.',
  },
  {
    question: '¿Cómo me puedo inscribir?',
    answer:
      `Escríbenos por WhatsApp al ${CONTACT.whatsappDisplay} (botón «Inscríbete» del sitio) o al correo ${CONTACT.email}. ` +
      'Te informamos las próximas fechas de inicio, los horarios y los pasos de inscripción del curso que elijas.',
  },
];
