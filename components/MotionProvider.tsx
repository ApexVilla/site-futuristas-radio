import React from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';

// Configuração única das animações do site:
// - reducedMotion="user": com "reduzir movimento" ligado no sistema, o framer-motion
//   não anima transformações (deslocamento/escala); a opacidade continua suave.
// - LazyMotion + domAnimation: os componentes usam `m.*` em vez de `motion.*`, o que
//   deixa de fora o motor de layout/projeção do framer-motion. Esse motor lia
//   window.innerWidth na montagem de cada elemento animado (reflow forçado apontado
//   pelo Lighthouse) e pesava no bundle.
// Não renderiza DOM próprio, então é neutro para pré-renderização/hidratação.
// O ideal é envolver o <App> uma vez; enquanto isso, as páginas e os componentes
// globais (Navbar, Footer, FloatingWhatsApp) usam este provedor diretamente.
export const MotionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">{children}</MotionConfig>
  </LazyMotion>
);

export default MotionProvider;
