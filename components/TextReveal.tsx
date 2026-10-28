import React, { useRef } from "react";
import { m, useInView, Variants } from "framer-motion";

interface Props {
    text: string;
    className?: string; // For font styling (size, weight, color)
    as?: React.ElementType; // Polymorphic tag, default h2
    delay?: number;
    duration?: number;
}

export const TextReveal: React.FC<Props> = ({
    text,
    className = "",
    as: Tag = 'h2',
    delay = 0,
    duration = 0.5,
}) => {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 }); // Trigger when 50% visible

    // Split text into words
    const words = text.split(" ");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: delay },
        },
    };

    const spring = { type: "spring" as const, damping: 12, stiffness: 100, duration };
    const child: Variants = {
        visible: { opacity: 1, y: 0, transition: spring },
        hidden: { opacity: 0, y: 20, transition: spring },
    };

    return (
        <Tag className={className}>
            {/* Texto inteiro, com espaços, uma vez só: é o que leitores de tela e buscadores leem.
                As letras animadas abaixo são desenhadas por ::before (content: attr(data-l)), então
                não entram no texto do documento (nada de "NuestraOferta" nem título repetido) e
                ficam aria-hidden (senão o título seria lido letra por letra). */}
            <span className="sr-only">{text}</span>
            <m.span
                ref={ref}
                aria-hidden="true"
                variants={container}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                style={{ overflow: "hidden", display: "flex", flexWrap: "wrap", justifyContent: "center", paddingBottom: "0.2em" }} // Added padding to prevent descender clipping
            >
                {words.map((word, wordIndex) => (
                    <span key={wordIndex} style={{ display: "inline-block", whiteSpace: "nowrap" }} className="mr-[0.25em] last:mr-0">
                        {Array.from(word).map((letter, letterIndex) => (
                            <m.span
                                variants={child}
                                key={`${wordIndex}-${letterIndex}`}
                                data-l={letter}
                                className="before:content-[attr(data-l)]"
                                style={{ display: "inline-block" }}
                            />
                        ))}
                    </span>
                ))}
            </m.span>
        </Tag>
    );
};
