import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Courses from './components/Courses';
import Audience from './components/Audience';
import Director from './components/Director';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-900 bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Audience />
        <Courses />
        <Director />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;