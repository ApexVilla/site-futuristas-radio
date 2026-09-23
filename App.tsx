import React from 'react';
import { RouterProvider, Routes, Route } from './components/Router';
import Navbar from './components/Navbar';
import { Homepage } from './pages/Homepage';
import { CourseDetail } from './pages/CourseDetail';
import { BlogMain } from './pages/BlogMain';
import { BlogPost } from './pages/BlogPost';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <RouterProvider>
      <div className="font-sans text-white bg-[#121316] min-h-screen flex flex-col justify-between">
        <Navbar />
        <main className="flex-grow">
          <Routes fallback={<Homepage />}>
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