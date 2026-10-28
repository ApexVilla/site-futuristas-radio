import React from 'react';
import { Link } from '../components/Router';
import { SEO } from '../components/SEO';
import { FOCO_ESCURO } from '../components/foco';

/**
 * Página 404. É o fallback do <Routes> e também o que /cursos/:slug e
 * /blog/:slug mostram para slugs desconhecidos, para que o 404.html
 * pré-renderizado hidrate igual em qualquer caminho inexistente.
 * Não depende do caminho atual (o mesmo HTML serve para todos).
 */
export const NotFound: React.FC = () => (
  <>
    <SEO
      title="Página no encontrada"
      description="La página que buscas no existe o fue movida. Visita nuestros cursos de locución, oratoria y podcast o el blog de Futuristas de la Radio."
      noindex
    />
    <div className="min-h-screen bg-[#121316] flex flex-col items-center justify-center text-center px-4 py-20">
      <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/30 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
        Error 404
      </span>
      <h1 className="text-4xl font-bold text-white mb-4">Página No Encontrada</h1>
      <p className="text-gray-400 mb-8 max-w-md">
        Lo sentimos, la página que buscas no existe o ha sido movida. Te invitamos a conocer nuestra oferta académica o a leer el blog.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          to="/"
          className={`px-6 py-3 rounded-full bg-[#800020] text-white hover:bg-[#a00028] transition-colors font-semibold ${FOCO_ESCURO}`}
        >
          Volver al Inicio
        </Link>
        <Link
          to="/#courses"
          className={`px-6 py-3 rounded-full border border-white/15 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors font-semibold ${FOCO_ESCURO}`}
        >
          Ver Cursos
        </Link>
        <Link
          to="/blog"
          className={`px-6 py-3 rounded-full border border-white/15 text-white hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors font-semibold ${FOCO_ESCURO}`}
        >
          Ir al Blog
        </Link>
      </div>
    </div>
  </>
);

export default NotFound;
