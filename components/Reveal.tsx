import React, { useEffect, useRef } from 'react';
import { motion, useInView, useAnimation, Variant } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  duration?: number;
  variant?: "fade-up" | "fade-down" | "slide-left" | "slide-right" | "zoom-in" | "blur-in";
  className?: string; // Allow custom classes for layout
}

export const Reveal: React.FC<Props> = ({
  children,
  width = "100%",
  delay = 0.25,
  duration = 0.5,
  variant = "fade-up",
  className = ""
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 }); // Trigger when 20% visible
  const mainControls = useAnimation();

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible");
    }
  }, [isInView, mainControls]);

  const getVariants = () => {
    const variants: { [key: string]: { hidden: Variant; visible: Variant } } = {
      "fade-up": {
        hidden: { opacity: 0, y: 75 },
        visible: { opacity: 1, y: 0 },
      },
      "fade-down": {
        hidden: { opacity: 0, y: -75 },
        visible: { opacity: 1, y: 0 },
      },
      "slide-left": {
        hidden: { opacity: 0, x: -75 },
        visible: { opacity: 1, x: 0 },
      },
      "slide-right": {
        hidden: { opacity: 0, x: 75 },
        visible: { opacity: 1, x: 0 },
      },
      "zoom-in": {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 },
      },
      "blur-in": {
        hidden: { opacity: 0, filter: "blur(10px)" },
        visible: { opacity: 1, filter: "blur(0px)" },
      },
    };
    return variants[variant] || variants["fade-up"];
  };

  const selectedVariant = getVariants();

  return (
    <div ref={ref} style={{ position: "relative", width }} className={className}>
      <motion.div
        variants={selectedVariant}
        initial="hidden"
        animate={mainControls}
        transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }} // Custom "out-quart" style easing for smoothness
      >
        {children}
      </motion.div>
    </div>
  );
};