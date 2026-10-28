import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from './Router';
import type { FaqItem } from '../lib/faq';

interface FAQProps {
  items: FaqItem[];
}

/**
 * Preguntas frecuentes visíveis (exigência do Google para o FAQPage).
 * <details> nativo: abre sem JavaScript e o texto completo fica no HTML.
 * Visual igual ao dos cartões de "Beneficios".
 */
export const FAQ: React.FC<FAQProps> = ({ items }) => (
  <section id="preguntas-frecuentes" className="py-20 bg-gradient-to-b from-[#1C1D21] to-[#121316] relative overflow-hidden">
    <div className="absolute top-0 left-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/25 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
            Preguntas Frecuentes
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Todo sobre Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF] to-[#D4AF37]">Cursos de Locución</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Duración, modalidades, inversión e inscripción: las respuestas a las dudas más comunes antes de empezar tu formación.
          </p>
        </motion.div>
      </div>

      <div className="space-y-4">
        {items.map(item => (
          <details
            key={item.question}
            className="group bg-[#1C1D21]/80 backdrop-blur-md rounded-2xl border border-white/5 hover:border-[#D4AF37]/35 open:border-[#D4AF37]/25 transition-colors duration-300 shadow-xl"
          >
            <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D4AF37]">
              <h3 className="text-base md:text-lg font-bold text-white group-hover:text-[#D4AF37] group-open:text-[#D4AF37] transition-colors duration-300">
                {item.question}
              </h3>
              <ChevronDown className="w-5 h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="px-6 pb-6 -mt-2 text-gray-400 leading-relaxed text-sm md:text-base">
              <p>{item.answer}</p>
              {item.link && (
                <Link to={item.link.to} className="inline-block mt-3 text-sm font-bold text-[#D4AF37] hover:underline">
                  {item.link.label}
                </Link>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
