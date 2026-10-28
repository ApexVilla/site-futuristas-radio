import React from 'react';
import { RouterProvider, Routes, Route } from './components/Router';
import Navbar from './components/Navbar';
import { Homepage } from './pages/Homepage';
import { CourseDetail } from './pages/CourseDetail';
import { BlogMain } from './pages/BlogMain';
import { BlogPost } from './pages/BlogPost';
import { NotFound } from './pages/NotFound';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

interface AppProps {
  /** Caminho inicial: a pré-renderização passa a rota; o navegador passa location.pathname. */
  initialPath?: string;
}

// Rota nova: acrescente o <Route> aqui e a entrada em lib/routes.ts
// (pré-renderização, sitemap.xml e llms.txt saem desse registro).
const App: React.FC<AppProps> = ({ initialPath }) => {
  return (
    <RouterProvider initialPath={initialPath}>
      <div className="font-sans text-white bg-[#121316] min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">
          <Routes fallback={<NotFound />}>
            <Route path="/" element={<Homepage />} />
            <Route path="/cursos/:slug" element={<CourseDetail />} />
            <Route path="/blog" element={<BlogMain />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </RouterProvider>
  );
};

export default App;
