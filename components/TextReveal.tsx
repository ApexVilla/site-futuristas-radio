import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Props {
    text: string;
    className?: string; // For font styling (size, weight, color)
    as?: React.ElementType; // Better type than keyof JSX.IntrinsicElements
    delay?: number;
    duration?: number;
}

export const TextReveal: React.FC<Props> = ({
    text,
    className = "",
    delay = 0,
    duration = 0.5,
    ...props
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 }); // Trigger when 50% visible

    // Split text into words
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay },
        },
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

    const Tag = (props.as || 'h2') as any; // Polymorphic tag, default to h2

    return (
        <Tag className={className}>
            <motion.span
                ref={ref}
                variants={container}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                style={{ overflow: "hidden", display: "flex", flexWrap: "wrap", justifyContent: "center", paddingBottom: "0.2em" }} // Added padding to prevent descender clipping
            >
                {words.map((word, wordIndex) => (
                    <React.Fragment key={wordIndex}>
                        {/* Espaço real entre palavras: no flex ele não ocupa lugar, mas buscadores e leitores de tela leem "Nuestra Oferta", não "NuestraOferta". */}
                        {wordIndex > 0 && ' '}
                        <span style={{ display: "inline-block", whiteSpace: "nowrap" }} className="mr-[0.25em] last:mr-0">
                            {Array.from(word).map((letter, letterIndex) => (
                                <motion.span variants={child} key={`${wordIndex}-${letterIndex}`} style={{ display: "inline-block" }}>
                                    {letter}
                                </motion.span>
                            ))}
                        </span>
                    </React.Fragment>
                ))}
            </motion.span>
        </Tag>
    );
};
