import React from 'react';
import { m } from 'framer-motion';
import { MotionProvider } from './MotionProvider';
import { FOCO_ESCURO } from './foco';

// No celular, a distância do rodapé da tela soma --cookie-banner-altura, que o aviso de
// cookies (CookieConsent) define no <html> enquanto está aberto: o botão sobe e não fica
// escondido atrás do aviso. A partir de 640 px o aviso fica à esquerda e o botão à direita,
// então não há sobreposição. Sem a variável, fica como antes (1.5rem).
// A escala no hover é só do framer-motion (whileHover); a classe CSS de transição/escala
// anterior brigava com o transform inline e animava `bottom` fora do compositor.
const FloatingWhatsApp: React.FC = () => {
  return (
    <MotionProvider>
      {/* Dentro de um landmark (o botão fixo ficava fora de header/main/footer). */}
      <aside aria-label="Contacto rápido">
      <m.a
        href="https://wa.me/584121110878?text=Hola,%20quisiera%20más%20información%20sobre%20los%20cursos%20de%20Futuristas%20de%20la%20Radio."
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-[calc(1.5rem+var(--cookie-banner-altura,0px))] sm:bottom-6 right-6 z-50 p-0 rounded-full shadow-2xl flex items-center justify-center group ${FOCO_ESCURO}`}
        aria-label="Contactar por WhatsApp"
        title="Contactar por WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
      >
        <svg width="60" height="60" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M112.5 18.9C100.1 6.5 83.6 0 66.1 0 30 0 0.6 29.4 0.6 65.4c0 11.5 3 22.7 8.7 32.7L0 131.4l34-8.9c9.6 5.3 20.4 8.1 31.4 8.1l0.1 0c36 0 65.4-29.4 65.5-65.4 0-17.5-6.8-33.9-18.5-46.3zM66.1 120.1l-0.1 0c-9.7 0-19.1-2.6-27.5-7.5l-2-1.2-20.5 5.4 5.5-19.9-1.3-2.1c-5.4-8.6-8.3-18.6-8.3-28.8 0-30.3 24.7-55 55-55 14.7 0 28.5 5.7 38.9 16.1 10.4 10.4 16.1 24.2 16.1 38.9 0 30.4-24.6 55.1-54.8 55.1zm30-41.1c-1.6-0.8-9.7-4.8-11.2-5.4-1.5-0.5-2.6-0.8-3.7 0.8-1.1 1.6-4.3 5.4-5.2 6.5-1 1-1.9 1.1-3.5 0.3-1.6-0.8-6.7-2.5-12.8-7.9-4.7-4.2-7.9-9.5-8.8-11.1-1-1.6-0.1-2.5 0.8-3.3 0.8-0.7 1.6-1.9 2.4-2.8 0.8-1 1.1-1.6 1.6-2.8 0.5-1.1 0.3-2.1-0.1-2.9-0.4-0.8-3.7-8.9-5-12.2-1.3-3.2-2.6-2.7-3.7-2.8l-3.1 0c-1.1 0-2.8 0.4-4.3 2-1.5 1.6-5.7 5.7-5.7 13.9 0 8.2 5.9 16.1 6.8 17.2 0.8 1.1 11.6 17.7 28.2 24.8 3.9 1.7 7 2.7 9.4 3.5 4 1.3 7.6 1.1 10.4 0.7 3.2-0.5 9.7-4 11.1-7.8 1.4-3.8 1.4-7.1 1-7.8-0.5-0.6-1.6-1-3.2-1.8z" fill="#25D366" />
        </svg>
        <span aria-hidden="true" className="absolute right-full mr-3 bg-white text-gray-800 px-3 py-1.5 rounded-lg text-xs font-bold shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 pointer-events-none hidden md:block border border-gray-100">
          ¿Dudas? ¡Escríbenos al WhatsApp!
        </span>
      </m.a>
      </aside>
    </MotionProvider>
  );
};

export default FloatingWhatsApp;
