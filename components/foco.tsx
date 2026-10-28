// Classes de foco visível (teclado) com as cores do site. Ficam num .tsx para o
// Tailwind encontrar as classes (o `content` só varre arquivos .tsx).
// Dourado sobre fundos escuros; vinho sobre fundos claros (contraste >= 3:1 nos dois casos).
export const FOCO_ESCURO =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]';
export const FOCO_CLARO =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vinotinto';

// Área de toque invisível de pelo menos 44 px em volta de ícones/links pequenos,
// sem mudar o tamanho desenhado (o pseudo-elemento faz parte do link).
export const AREA_TOQUE =
  "relative after:absolute after:left-1/2 after:top-1/2 after:h-11 after:w-11 after:min-w-full after:min-h-full after:-translate-x-1/2 after:-translate-y-1/2 after:content-['']";
