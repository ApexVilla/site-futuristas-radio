import React from 'react';
import { RouterProvider, Routes, Route } from './components/Router';
import Navbar from './components/Navbar';
import { Homepage } from './pages/Homepage';
import { CourseDetail } from './pages/CourseDetail';
import { BlogMain } from './pages/BlogMain';
import { BlogPost } from './pages/BlogPost';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { CookiePolicy } from './pages/CookiePolicy';
import { TermsConditions } from './pages/TermsConditions';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CookieConsent from './components/CookieConsent';

const App: React.FC = () => {
  return (
    <RouterProvider>
      <div className="font-sans text-white bg-[#121316] min-h-screen flex flex-col justify-between">
        {/* Primero en el DOM para que el teclado llegue antes al aviso; visualmente es fijo abajo. */}
        <CookieConsent />
        <Navbar />
        <main className="flex-grow">
          <Routes fallback={<Homepage />}>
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
    </RouterProvider>
  );
};

export default App;