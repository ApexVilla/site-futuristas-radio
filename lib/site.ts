// Dados institucionais usados em metadados, JSON-LD, llms.txt e security.txt.
// Só entram aqui fatos que o site já publica e que o dono confirmou ou que
// constam como contato oficial. Afirmações ainda não confirmadas (anos de
// trajetória, número de alunos, avaliações, vínculos com UCV/LUZ) ficam de
// fora de propósito — ver docs/auditoria-2026-10-28/seo-ia.md. Desde
// 29/10/2026 os cursos são comunicados como 100% online, sem sede nem
// endereço de rua (docs/atualizacao-cursos-2026-10-29/README.md).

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

/** Só o país: as aulas são online e o site não publica endereço de rua. */
export const ADDRESS = {
  addressCountry: 'VE',
};

/** Modalidade de todos os cursos, por decisão do dono (29/10/2026). */
export const COURSE_MODALITY = '100% online';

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
  'Academia de locución venezolana con cursos 100% online de locución, dicción, oratoria y conferencia, producción para radio, publicidad, redacción, periodismo y podcast, para estudiantes de Venezuela y Latinoamérica.';

/** Converte caminho do site ("/x") em URL absoluta; a raiz fica "https://…/". */
export const absoluteUrl = (pathOrUrl: string): string => {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const p = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${p}`;
};

/** Link de WhatsApp com mensagem pré-preenchida. */
export const whatsappLink = (message: string): string =>
  `${CONTACT.whatsappUrl}?text=${encodeURIComponent(message)}`;
