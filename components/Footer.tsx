import React from 'react';
import { Mail, Instagram, Facebook, Phone, MapPin } from 'lucide-react';
import { Reveal } from './Reveal';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-20 pb-10 border-t-4 border-vinotinto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-6">
            <Reveal variant="fade-up">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full bg-white p-1 shadow-lg">
                  <img src="/logo.png" alt="Futuristas de la Radio Logo" className="w-full h-full object-contain rounded-full" />
                </div>
                <h3 className="font-serif text-xl font-bold leading-tight">
                  FUTURISTAS <br /><span className="text-red-brand">DE LA RADIO</span>
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                21 años formando a los profesionales de la voz con ética, excelencia y pasión. Tu futuro comienza cuando decides hablar.
              </p>
            </Reveal>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <Reveal delay={0.2} variant="fade-up">
              <h4 className="font-bold text-lg mb-4 text-gray-200">Contacto</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-gray-400">
                  <Phone className="text-red-brand shrink-0" size={20} />
                  <span>0412-111-08-78</span>
                </li>
                <li className="flex items-start gap-3 text-gray-400">
                  <Mail className="text-red-brand shrink-0" size={20} />
                  <span>futuristasdelaradio@gmail.com</span>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <Reveal delay={0.4} variant="fade-up">
              <h4 className="font-bold text-lg mb-4 text-gray-200">Enlaces</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-red-brand transition-colors">Inicio</a></li>
                <li><a href="#about" className="hover:text-red-brand transition-colors">Nosotros</a></li>
                <li><a href="#courses" className="hover:text-red-brand transition-colors">Cursos</a></li>
                <li><a href="#director" className="hover:text-red-brand transition-colors">Dirección</a></li>
              </ul>
            </Reveal>
          </div>

          {/* Social */}
          <div className="space-y-6">
            <Reveal delay={0.6} variant="fade-up">
              <h4 className="font-bold text-lg mb-4 text-gray-200">Síguenos</h4>
              <div className="flex space-x-4">
                <a href="https://instagram.com/futuristasdelaradio" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-vinotinto transition-colors duration-300 transform hover:scale-110">
                  <Instagram size={20} />
                </a>
                <a href="https://facebook.com/FuturistasDeLaRadio" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-vinotinto transition-colors duration-300 transform hover:scale-110">
                  <Facebook size={20} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <Reveal variant="blur-in" delay={0.8}>
            <p>&copy; {new Date().getFullYear()} Academia Futuristas de la Radio. Todos los derechos reservados.</p>
          </Reveal>
        </div>
      </div>
    </footer>
  );
};

export default Footer;