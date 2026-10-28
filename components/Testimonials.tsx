import React from 'react';
import { m } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '../data';
import { iniciaisDe } from './fecha';
import { imageProps } from '../images';

// Depoimentos reais de egressos (nome, curso, texto e foto opcional), publicados só com
// autorização. Decisão do dono (28/10/2026): os 5 depoimentos anteriores eram inventados e
// saíram; com a lista vazia a seção não aparece. Para publicar, preencha testimonials em data.ts.
export const Testimonials: React.FC = () => {
  if (testimonials.length === 0) return null;

  return (
    <section id="testimonios" aria-labelledby="testimonios-titulo" className="py-20 bg-gradient-to-b from-[#121316] to-[#1C1D21] relative overflow-hidden">
      {/* Decorative backdrop elements */}
      <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#800020]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
              Testimonios de Egresados
            </span>
            <h2 id="testimonios-titulo" className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Nuestros Egresados <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF] to-[#D4AF37]">Están al Aire</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Conoce el testimonio y la experiencia real de profesionales que transformaron su voz y sus carreras en nuestra academia.
            </p>
          </m.div>
        </div>

        <ul className="flex flex-wrap justify-center gap-8">
          {testimonials.map((dep, index) => (
            <m.li
              key={dep.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="w-full md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] bg-[#121316]/90 p-8 rounded-2xl border border-white/5 hover:border-[#D4AF37]/25 transition-colors duration-300 shadow-xl flex flex-col justify-between relative group"
            >
              <div aria-hidden="true" className="absolute top-6 right-6 text-white/5 group-hover:text-[#D4AF37]/10 transition-colors duration-300">
                <Quote className="w-12 h-12" />
              </div>

              <blockquote className="text-gray-300 leading-relaxed text-sm italic mb-6 relative z-10">
                "{dep.text}"
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5 mt-auto">
                {/* Iniciais atrás da foto (relative + isolate + -z-10): sem foto, ou se ela falhar,
                    aparecem as iniciais no mesmo círculo, sem serviço externo. */}
                <div className="relative isolate w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]/30 bg-[#1C1D21] flex items-center justify-center shrink-0">
                  <span aria-hidden="true" className="absolute inset-0 -z-10 flex items-center justify-center text-white font-bold text-sm">
                    {iniciaisDe(dep.name)}
                  </span>
                  {dep.image && (
                    <img
                      {...imageProps(dep.image, '48px')}
                      alt={dep.imageAlt ?? ''}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.style.visibility = 'hidden';
                      }}
                    />
                  )}
                </div>
                <div>
                  <h3 className="text-white font-bold text-base group-hover:text-[#D4AF37] transition-colors duration-200">
                    {dep.name}
                  </h3>
                  <p className="text-[#D4AF37] text-xs font-medium">{dep.course}</p>
                </div>
              </div>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
};
