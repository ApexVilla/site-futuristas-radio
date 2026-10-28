// Dados institucionais usados em metadados, JSON-LD, llms.txt e security.txt.
// Só entram aqui fatos que o site já publica e que o dono confirmou ou que
// constam como contato oficial. Afirmações ainda não confirmadas (anos de
// trajetória, sedes fora de Caracas, número de alunos, avaliações, vínculos
// com UCV/LUZ) ficam de fora de propósito — ver docs/auditoria-2026-10-28/seo-ia.md.

export const SITE_URL = 'https://futuristasdelaradio.com';
export const SITE_NAME = 'Futuristas de la Radio';
export const SITE_ALTERNATE_NAME = 'Academia de Locución Futuristas de la Radio';
export const SITE_LANGUAGE = 'es-VE';
export const OG_LOCALE = 'es_VE';

/** Imagem social padrão (1200×630), criada pelo agente de assets em public/. */
export const DEFAULT_OG_IMAGE = { path: '/og-image.jpg', width: 1200, height: 630 };
/** Ícone 512×512 gerado do logo pelo agente de assets (public/icon-512.png). */
export const LOGO = { path: '/icon-512.png', width: 512, height: 512 };

export const CONTACT = {
  whatsappDisplay: '+58 412-111-08-78',
  telephone: '+58-412-111-08-78',
  whatsappUrl: 'https://wa.me/584121110878',
  email: 'futuristasdelaradio@gmail.com',
  instagramUrl: 'https://www.instagram.com/futuristasdelaradio',
};

/** Endereço visível no rodapé: "Sede Central: La Campiña, Caracas". */
export const ADDRESS = {
  streetAddress: 'La Campiña',
  addressLocality: 'Caracas',
  addressRegion: 'Distrito Capital',
  addressCountry: 'VE',
};

/** Diretor acadêmico, apenas com o que a seção "Dirección Académica" mostra. */
export const DIRECTOR = {
  name: 'Jhonny Gutiérrez',
  honorificPrefix: 'Lcdo.',
  displayName: 'Lcdo. Jhonny Gutiérrez',
  jobTitle: 'Director académico',
  description: 'Comunicador social y conferencista; locutor y productor de radio profesional.',
  instagramUrl: 'https://www.instagram.com/jhonnygutierrez',
};

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const DIRECTOR_ID = `${SITE_URL}/#director`;

export const ORGANIZATION_DESCRIPTION =
  'Academia de locución en Caracas, Venezuela, con cursos presenciales y online de locución profesional, oratoria, producción radial, podcast y comunicación digital.';

/** Converte caminho do site ("/x") em URL absoluta; a raiz fica "https://…/". */
export const absoluteUrl = (pathOrUrl: string): string => {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const p = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${p}`;
};

/** Link de WhatsApp com mensagem pré-preenchida. */
export const whatsappLink = (message: string): string =>
  `${CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
