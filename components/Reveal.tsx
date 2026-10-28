import React, { useRef } from 'react';
import { m, useInView, Variant } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  duration?: number;
  variant?: "fade-up" | "fade-down" | "slide-left" | "slide-right" | "zoom-in" | "blur-in";
  className?: string; // Allow custom classes for layout
}

type Variantes = { hidden: Variant; visible: Variant };

// Só opacidade e transformações: são animadas no compositor (sem repintar a cada quadro).
const VARIANTES: Record<NonNullable<Props['variant']>, Variantes> = {
  "fade-up": { hidden: { opacity: 0, y: 75 }, visible: { opacity: 1, y: 0 } },
  "fade-down": { hidden: { opacity: 0, y: -75 }, visible: { opacity: 1, y: 0 } },
  "slide-left": { hidden: { opacity: 0, x: -75 }, visible: { opacity: 1, x: 0 } },
  "slide-right": { hidden: { opacity: 0, x: 75 }, visible: { opacity: 1, x: 0 } },
  "zoom-in": { hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } },
  // Antes animava filter: blur(10px) -> 0, que o navegador não consegue compor
  // ("non-composited animation" no Lighthouse). Agora é um fade com leve aproximação.
  "blur-in": { hidden: { opacity: 0, scale: 0.97 }, visible: { opacity: 1, scale: 1 } },
};

export const Reveal: React.FC<Props> = ({
  children,
  width = "100%",
  delay = 0.25,
  duration = 0.5,
  variant = "fade-up",
  className = ""
}) => {
  const ref = useRef<HTMLDivElement>(null);
  // O alvo observado é o invólucro sem transformação, então o deslocamento inicial não atrasa o disparo.
  const visivel20 = useInView(ref, { once: true, amount: 0.2 });
  // Um bloco mais alto que ~5 telas nunca chega a 20% visível (ex.: a lista de perguntas
  // frequentes no celular) e ficaria invisível para sempre: para ele basta o topo passar de
  // 3/4 da tela. O critério de 20% continua valendo para o que está no fim da página.
  const topoEntrou = useInView(ref, { once: true, margin: '0px 0px -25% 0px' });
  const isInView = visivel20 || topoEntrou;

  // Quando o invólucro tem altura definida (h-full), o filho animado também precisa ocupá-la:
  // sem isso os cartões de uma mesma linha ficam com alturas diferentes e, durante a animação,
  // imagens absolute (ex.: foto do diretor) ficam com altura 0, porque o transform cria um
  // novo bloco de contenção.
  const preencher = /(^|\s)h-full(\s|$)/.test(className);

  return (
    <div ref={ref} style={{ position: "relative", width }} className={className}>
      <m.div
        variants={VARIANTES[variant] || VARIANTES["fade-up"]}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }} // Custom "out-quart" style easing for smoothness
        className={preencher ? 'h-full' : undefined}
      >
        {children}
      </m.div>
    </div>
  );
};
