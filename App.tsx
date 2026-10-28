import React from 'react';
import { RouterProvider, Routes, Route } from './components/Router';
import Navbar from './components/Navbar';
import { Homepage } from './pages/Homepage';
import { CourseDetail } from './pages/CourseDetail';
import { BlogMain } from './pages/BlogMain';
import { BlogPost } from './pages/BlogPost';
import { NotFound } from './pages/NotFound';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { CookiePolicy } from './pages/CookiePolicy';
import { TermsConditions } from './pages/TermsConditions';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CookieConsent from './components/CookieConsent';
import { MotionProvider } from './components/MotionProvider';

interface AppProps {
  /** Caminho inicial: a pré-renderização passa a rota; o navegador passa location.pathname. */
  initialPath?: string;
}

// Rota nova: acrescente o <Route> aqui e a entrada em lib/routes.ts
// (pré-renderização, sitemap.xml e llms.txt saem desse registro).
const App: React.FC<AppProps> = ({ initialPath }) => {
  return (
    <RouterProvider initialPath={initialPath}>
      {/* Um só provedor de animação para o app inteiro: LazyMotion (os componentes usam `m.*`,
          sem o motor de projeção do framer-motion) e reducedMotion="user". */}
      <MotionProvider>
      <div className="font-sans text-white bg-[#121316] min-h-screen flex flex-col justify-between">
        {/* Primero en el DOM para que el teclado llegue antes al aviso; visualmente es fijo abajo. */}
        <CookieConsent />
        <Navbar />
        <main className="flex-grow">
          <Routes fallback={<NotFound />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/cursos/:slug" element={<CourseDetail />} />
            <Route path="/blog" element={<BlogMain />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/politica-de-privacidad" element={<PrivacyPolicy />} />
            <Route path="/politica-de-cookies" element={<CookiePolicy />} />
            <Route path="/terminos-y-condiciones" element={<TermsConditions />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
      </MotionProvider>
    </RouterProvider>
  );
};

export default App;
