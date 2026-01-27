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
                <div className="w-20 h-20 rounded-full bg-white shadow-lg overflow-hidden shrink-0">
                  <img src="/logo.jpg?v=3" alt="Futuristas de la Radio Logo" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-serif text-xl font-bold leading-tight">
                  Academia <br /><span className="text-red-brand">"Futuristas de la Radio"</span>
                </h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                21 años Formando al público en general y profesionales de la voz con ética, excelencia, pasión y Profesionalismo. Tú Futuro Comienza con Nosotros.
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
                <a href="https://instagram.com/futuristasdelaradio" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 transform hover:scale-110 hover:shadow-lg rounded-xl overflow-hidden" aria-label="Instagram">
                  <svg width="40" height="40" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M96 0H36C16.1 0 0 16.1 0 36V96C0 115.9 16.1 132 36 132H96C115.9 132 132 115.9 132 96V36C132 16.1 115.9 0 96 0Z" fill="url(#instagram-gradient-footer)" />
                    <defs>
                      <radialGradient id="instagram-gradient-footer" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(38.5 137.5) rotate(-90) scale(143 148.5)">
                        <stop stopColor="#FFDD55" />
                        <stop offset="0.1" stopColor="#FFDD55" />
                        <stop offset="0.5" stopColor="#FF543E" />
                        <stop offset="1" stopColor="#C837AB" />
                      </radialGradient>
                    </defs>
                    <path d="M66 32C47.2 32 32 47.2 32 66C32 84.8 47.2 100 66 100C84.8 100 100 84.8 100 66C100 47.2 84.8 32 66 32ZM66 88C53.8 88 44 78.2 44 66C44 53.8 53.8 44 66 44C78.2 44 88 53.8 88 66C88 78.2 78.2 88 66 88ZM109 31C109 35.4 105.4 39 101 39C96.6 39 93 35.4 93 31C93 26.6 96.6 23 101 23C105.4 23 109 26.6 109 31Z" fill="white" />
                  </svg>
                </a>
                <a href="https://facebook.com/FuturistasDeLaRadio" target="_blank" rel="noopener noreferrer" className="transition-transform duration-300 transform hover:scale-110 hover:shadow-lg rounded-xl overflow-hidden" aria-label="Facebook">
                  <svg width="40" height="40" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M132 66C132 29.5 102.5 0 66 0C29.5 0 0 29.5 0 66C0 99 24.1 126.4 55.7 131.3V85.1H38.9V66H55.7V51.4C55.7 34.8 65.6 25.7 80.7 25.7C88 25.7 95.6 27 95.6 27V43.3H87.2C78.9 43.3 76.4 48.4 76.4 53.7V66H94.8L91.8 85.1H76.4V131.3C108 126.4 132 99 132 66Z" fill="#1877F2" />
                    <path d="M91.8 85.1L94.8 66H76.4V53.7C76.4 48.4 78.9 43.3 87.2 43.3H95.6V27C95.6 27 88 25.7 80.7 25.7C65.6 25.7 55.7 34.8 55.7 51.4V66H38.9V85.1H55.7V131.3C59.1 131.9 62.5 132.1 66 132.1C69.5 132.1 72.9 131.9 76.3 131.3V85.1H91.8Z" fill="white" />
                  </svg>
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