import React, { createContext, useContext, useEffect } from 'react';
import { useRouter } from './Router';
import { buildHead, HeadData, HeadInput, HeadTag, JsonLdNode } from '../lib/head';
import { absoluteUrl, ORGANIZATION_ID, SITE_NAME, SITE_URL } from '../lib/site';

export type { BreadcrumbItem } from '../lib/head';

/**
 * Coletor da pré-renderização: no servidor o <SEO> grava aqui o <head> da
 * página em vez de mexer no DOM. No navegador o contexto é nulo.
 */
export interface HeadCollector {
  head: HeadData | null;
}
export const HeadContext = createContext<HeadCollector | null>(null);

interface SEOProps extends HeadInput {
  /** Mantido por compatibilidade; o Google ignora meta keywords e ela não é mais emitida. */
  keywords?: string;
}

const MANAGED = 'data-seo';

// Trusted Types: com `require-trusted-types-for 'script'` na CSP, escrever texto
// num <script> exige um TrustedScript. O único texto de script que o site gera
// é o JSON-LD serializado por lib/head.ts a partir de data.ts (sem entrada de
// visitante), então a política só repassa esse texto. Sem Trusted Types no
// navegador, o texto vai como string comum.
type ScriptPolicy = { createScript: (input: string) => unknown };
export const JSON_LD_POLICY = 'futuristas-jsonld';
let jsonLdPolicy: ScriptPolicy | null | undefined;
const trustedJsonLd = (json: string): string => {
  if (jsonLdPolicy === undefined) {
    const tt = (window as unknown as { trustedTypes?: { createPolicy: (name: string, rules: ScriptPolicy) => ScriptPolicy } }).trustedTypes;
    try {
      jsonLdPolicy = tt ? tt.createPolicy(JSON_LD_POLICY, { createScript: (input: string) => input }) : null;
    } catch {
      jsonLdPolicy = null;
    }
  }
  return (jsonLdPolicy ? jsonLdPolicy.createScript(json) : json) as string;
};

const createTag = (t: HeadTag): HTMLElement => {
  const el = document.createElement(t.tag);
  for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v);
  el.setAttribute(MANAGED, '');
  if (t.tag === 'script' && t.json) el.textContent = trustedJsonLd(t.json);
  return el;
};

const sameTag = (el: Element, t: HeadTag): boolean =>
  el.tagName.toLowerCase() === t.tag &&
  Object.entries(t.attrs).every(([k, v]) => el.getAttribute(k) === v) &&
  (t.tag !== 'script' || el.textContent === t.json);

/** Aplica o <head> da página no navegador (navegação SPA). */
const applyHead = (head: HeadData) => {
  if (document.title !== head.title) document.title = head.title;
  const current = Array.from(document.head.querySelectorAll(`[${MANAGED}]`));
  // Primeira carga: o HTML pré-renderizado já traz exatamente estas tags.
  if (current.length === head.tags.length && current.every((el, i) => sameTag(el, head.tags[i]))) return;
  current.forEach(el => el.remove());
  for (const t of head.tags) document.head.appendChild(createTag(t));
};

export const SEO: React.FC<SEOProps> = (props) => {
  const { path } = useRouter();
  const head = buildHead(props, path);
  const collector = useContext(HeadContext);
  if (collector) collector.head = head;

  const key = JSON.stringify(head);
  useEffect(() => {
    try {
      applyHead(head);
    } catch (error) {
      // Metadado nunca derruba a página (o HTML pré-renderizado já traz o head certo).
      console.warn('[SEO] head não atualizado', error);
    }
    // `key` resume todo o conteúdo do head; `head` muda de identidade a cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null; // This component doesn't render visual DOM elements, only manages <head>
};

// Helpers to build schemas easily

const COURSE_MODES: [RegExp, string][] = [
  [/semipresencial/i, 'Blended'],
  [/(^|[^i])presencial/i, 'Onsite'],
  [/online/i, 'Online'],
];

/** "Presencial / Online" → ["Onsite", "Online"]. */
export const courseModes = (modality?: string): string[] => {
  const modes = COURSE_MODES.filter(([re]) => re.test(modality || '')).map(([, mode]) => mode);
  return modes.length ? modes : ['Onsite'];
};

const hoursToIso = (hours?: string): string | undefined => {
  const n = /\d+/.exec(hours || '')?.[0];
  return n ? `PT${n}H` : undefined;
};

const weeksToIso = (duration?: string): string | undefined => {
  const n = /\d+/.exec(duration || '')?.[0];
  return n && /semana/i.test(duration || '') ? `P${n}W` : undefined;
};

export const buildCourseSchema = (course: {
  title: string;
  description: string;
  slug: string;
  price?: number;
  duration?: string;
  hours?: string;
  modality?: string;
  image?: string;
  pensum?: string[];
  learningOutcomes?: string[];
}): JsonLdNode => {
  const url = `${SITE_URL}/cursos/${course.slug}`;
  const workload = hoursToIso(course.hours);
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    '@id': `${url}#course`,
    name: `Curso de ${course.title}`,
    description: course.description,
    url,
    inLanguage: 'es',
    ...(course.image ? { image: absoluteUrl(course.image) } : {}),
    provider: {
      '@type': 'EducationalOrganization',
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      sameAs: `${SITE_URL}/`,
    },
    ...(course.learningOutcomes?.length ? { teaches: course.learningOutcomes } : {}),
    ...(course.pensum?.length
      ? { syllabusSections: course.pensum.map(name => ({ '@type': 'Syllabus', name })) }
      : {}),
    ...(weeksToIso(course.duration) ? { timeRequired: weeksToIso(course.duration) } : {}),
    // Preço publicado em data.ts. Sem preço, não há Offer (nada inventado).
    ...(typeof course.price === 'number'
      ? {
          offers: {
            '@type': 'Offer',
            price: String(course.price),
            priceCurrency: 'USD',
            category: 'Paid',
            url,
          },
        }
      : {}),
    hasCourseInstance: courseModes(course.modality).map(mode => ({
      '@type': 'CourseInstance',
      courseMode: mode,
      ...(workload ? { courseWorkload: workload } : {}),
      ...(mode === 'Onsite'
        ? {
            location: {
              '@type': 'Place',
              name: 'Sede central La Campiña',
              address: { '@type': 'PostalAddress', addressLocality: 'Caracas', addressCountry: 'VE' },
            },
          }
        : {}),
    })),
  };
};

export const buildFAQSchema = (faqs: { question: string; answer: string }[], id = `${SITE_URL}/#faq`): JsonLdNode => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': id,
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
};
