import React from 'react';
import { Cookie, Settings } from 'lucide-react';
import { LegalLayout, LegalLink, LegalNote, LegalP, LegalSection, LegalStrong } from '../components/LegalLayout';
import { LEGAL_ROUTES } from '../components/legalInfo';
import { CONSENT_STORAGE_KEY, openCookieSettings } from '../components/consent';

interface StorageItem {
  name: string;
  type: string;
  purpose: string;
  duration: string;
  provider: string;
}

const storedItems: StorageItem[] = [
  {
    name: CONSENT_STORAGE_KEY,
    type: 'Almacenamiento local del navegador (localStorage) · Necesario',
    purpose: 'Recordar tu elección en el aviso de cookies: versión del aviso, fecha y categorías aceptadas o rechazadas.',
    duration: 'Hasta que cambies tu elección o borres los datos del sitio en tu navegador.',
    provider: 'Futuristas de la Radio (propio). No se envía a ningún servidor.',
  },
];

const StorageCard: React.FC<{ item: StorageItem }> = ({ item }) => (
  <div className="bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-lg my-6">
    <div className="flex items-center gap-3 mb-4">
      <div className="bg-[#D4AF37]/10 w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
        <Cookie className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
      </div>
      <code className="text-white font-bold text-sm md:text-base break-all">{item.name}</code>
    </div>
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
      {[
        ['Tipo', item.type],
        ['Finalidad', item.purpose],
        ['Duración', item.duration],
        ['Titular', item.provider],
      ].map(([label, value]) => (
        <div key={label}>
          <dt className="text-gray-400 text-xs uppercase font-semibold mb-1">{label}</dt>
          <dd className="text-gray-300 leading-relaxed">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

const categories: { name: string; status: string; active: boolean; text: string }[] = [
  {
    name: 'Necesarias',
    status: 'Siempre activas',
    active: true,
    text: 'Imprescindibles para que el sitio funcione y para recordar tu elección. No requieren consentimiento.',
  },
  {
    name: 'Analíticas',
    status: 'No se usan actualmente',
    active: false,
    text: 'Medirían de forma agregada cómo se usa el sitio. Hoy no usamos ninguna; si la incorporamos, solo se cargará con tu consentimiento.',
  },
  {
    name: 'Marketing',
    status: 'No se usan actualmente',
    active: false,
    text: 'Medirían campañas o mostrarían publicidad personalizada en otras plataformas. Hoy no usamos ninguna; tampoco se cargarían sin tu consentimiento.',
  },
];

const sections: LegalSection[] = [
  {
    id: 'que-son',
    title: 'Qué son las cookies',
    content: (
      <LegalP>
        Las cookies son pequeños archivos que un sitio web guarda en tu navegador. Existen tecnologías parecidas, como el almacenamiento
        local (localStorage), que también guardan información en tu dispositivo. En esta política llamamos «cookies» a todas ellas.
      </LegalP>
    ),
  },
  {
    id: 'que-usamos',
    title: 'Qué usa este sitio',
    content: (
      <>
        <LegalNote>
          Este sitio <LegalStrong>no instala cookies propias</LegalStrong> y no usa cookies de análisis, de publicidad ni de redes
          sociales. Lo único que guarda en tu navegador es la elección que haces en el aviso de cookies.
        </LegalNote>
        <StorageCard item={storedItems[0]} />
        <LegalP>
          Puedes comprobarlo en las herramientas para desarrolladores de tu navegador, en la sección de almacenamiento del sitio.
        </LegalP>
      </>
    ),
  },
  {
    id: 'cloudflare',
    title: 'Cookies técnicas de nuestro proveedor de seguridad',
    content: (
      <LegalP>
        El sitio se entrega a través de Cloudflare, nuestro proveedor de red y protección. En situaciones concretas, por ejemplo si
        detecta tráfico automatizado o te muestra una verificación de seguridad, Cloudflare puede instalar cookies técnicas
        estrictamente necesarias como <code className="text-white">__cf_bm</code> o <code className="text-white">cf_clearance</code>.
        Sirven solo para proteger el sitio, duran poco tiempo y no se usan para publicidad. En nuestra revisión del 28 de octubre de
        2026 no se instaló ninguna durante la navegación normal.
      </LegalP>
    ),
  },
  {
    id: 'categorias',
    title: 'Categorías y estado actual',
    content: (
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        {categories.map((category) => (
          <li key={category.name} className="bg-[#1C1D21]/40 p-5 rounded-2xl border border-white/5">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="font-bold text-white">{category.name}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                  category.active
                    ? 'bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/25'
                    : 'bg-white/5 text-gray-400 border-white/10'
                }`}
              >
                {category.status}
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{category.text}</p>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 'enlaces',
    title: 'Plataformas externas enlazadas',
    content: (
      <LegalP>
        Los botones de WhatsApp, Instagram y Facebook son enlaces simples: no cargan nada mientras navegas por nuestro sitio. Si los
        pulsas, abrirás la plataforma correspondiente, que puede usar sus propias cookies conforme a sus políticas.
      </LegalP>
    ),
  },
  {
    id: 'gestionar',
    title: 'Cómo gestionar tu elección',
    content: (
      <>
        <LegalP>
          Puedes cambiar tu elección cuando quieras desde el enlace «Configurar cookies» del pie de página o con este botón:
        </LegalP>
        <button
          type="button"
          onClick={() => openCookieSettings()}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#c49e27] text-[#121316] font-bold text-sm uppercase tracking-wider transition-colors mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121316]"
        >
          <Settings className="w-4 h-4" aria-hidden="true" />
          <span>Configurar cookies</span>
        </button>
        <LegalP>
          También puedes ver, borrar o bloquear las cookies y el almacenamiento local de cada sitio desde la configuración de privacidad
          de tu navegador (Chrome, Edge, Firefox, Safari u otro). Si borras los datos de este sitio, el aviso volverá a aparecer en tu
          próxima visita.
        </LegalP>
      </>
    ),
  },
  {
    id: 'cambios',
    title: 'Cambios en esta política',
    content: (
      <LegalP>
        Si en el futuro incorporamos herramientas opcionales, las describiremos aquí antes de activarlas y te volveremos a pedir tu
        elección: el aviso tiene una versión y, cuando cambia, las elecciones anteriores dejan de valer. Para saber cómo tratamos tus
        datos en general, consulta la <LegalLink to={LEGAL_ROUTES.privacy}>Política de Privacidad</LegalLink>.
      </LegalP>
    ),
  },
];

export const CookiePolicy: React.FC = () => (
  <LegalLayout
    path={LEGAL_ROUTES.cookies}
    title="Política de Cookies"
    seoTitle="Política de Cookies"
    seoDescription="Qué cookies y almacenamiento local usa el sitio de Futuristas de la Radio: solo el registro de tu elección. Sin cookies de análisis ni de publicidad."
    intro={
      <LegalP>
        Esta política explica qué información guarda el sitio <LegalStrong>futuristasdelaradio.com</LegalStrong> en tu navegador, para
        qué y cómo puedes cambiar tu elección en cualquier momento.
      </LegalP>
    }
    sections={sections}
  />
);
