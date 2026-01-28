import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
    text: string;
    className?: string; // For font styling (size, weight, color)
    delay?: number;
    duration?: number;
}

export const TextReveal: React.FC<Props> = ({
    text,
    className = "",
    delay = 0,
    duration = 0.5
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 }); // Trigger when 50% visible

    // Split text into characters
    const letters = Array.from(text);

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                duration: duration,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                duration: duration,
            },
        },
    };

    return (
        <motion.h2
            ref={ref}
            style={{ overflow: "hidden", display: "flex", flexWrap: "wrap", justifyContent: "center", paddingBottom: "0.2em" }} // Added padding to prevent descender clipping
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={className}
        >
            {letters.map((letter, index) => (
                <motion.span variants={child} key={index}>
                    {letter === " " ? "\u00A0" : letter}
                </motion.span>
            ))}
        </motion.h2>
    );
};
