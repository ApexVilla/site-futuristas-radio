import React from 'react';
import { m } from 'framer-motion';
import { Star, Quote, Calendar } from 'lucide-react';
import { initialGraduates } from '../data';
import { anoDe, iniciaisDe } from './fecha';
import { imageProps } from '../images';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 bg-gradient-to-b from-[#121316] to-[#1C1D21] relative overflow-hidden">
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
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Nuestros Egresados <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF] to-[#D4AF37]">Están al Aire</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Conoce el testimonio y la experiencia real de profesionales que transformaron su voz y sus carreras en nuestra academia.
            </p>
          </m.div>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialGraduates.map((grad, index) => (
            <m.li
              key={grad.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-[#121316]/90 p-8 rounded-2xl border border-white/5 hover:border-[#D4AF37]/25 transition-colors duration-300 shadow-xl flex flex-col justify-between relative group"
            >
              <div aria-hidden="true" className="absolute top-6 right-6 text-white/5 group-hover:text-[#D4AF37]/10 transition-colors duration-300">
                <Quote className="w-12 h-12" />
              </div>

              <div>
                {/* Stars and Rating */}
                <div className="flex items-center gap-1 mb-6" role="img" aria-label={`${grad.rating || 5} de 5 estrellas`}>
                  {[...Array(grad.rating || 5)].map((_, i) => (
                    <Star key={i} aria-hidden="true" className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                <blockquote className="text-gray-300 leading-relaxed text-sm italic mb-6 relative z-10">
                  "{grad.comment}"
                </blockquote>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5 mt-auto">
                {/* Iniciais atrás da foto (relative + isolate + -z-10): se a imagem falhar, ela some e
                    as iniciais aparecem no mesmo círculo. Antes o fallback buscava um SVG em
                    api.dicebear.com (terceiro). */}
                <div className="relative isolate w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]/30 bg-[#1C1D21] flex items-center justify-center shrink-0">
                  {grad.image && (
                    <span aria-hidden="true" className="absolute inset-0 -z-10 flex items-center justify-center text-white font-bold text-sm">
                      {iniciaisDe(grad.name)}
                    </span>
                  )}
                  {grad.image ? (
                    <img
                      {...imageProps(grad.image, '48px')}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.visibility = 'hidden';
                      }}
                    />
                  ) : (
                    <div aria-hidden="true" className="text-white font-bold text-sm">
                      {iniciaisDe(grad.name)}
                    </div>
                  )}
                </div>
                <div>
                  {/* h3: vem logo depois do h2 da seção (antes era h4 e pulava um nível). */}
                  <h3 className="text-white font-bold text-base group-hover:text-[#D4AF37] transition-colors duration-200">
                    {grad.name}
                  </h3>
                  <p className="text-[#D4AF37] text-xs font-medium">
                    {grad.role || 'Locutor Certificado'}
                  </p>
                  {/* text-gray-400 (já usado no site): o gray-500 a 10 px tinha contraste ~4:1. */}
                  <p className="flex items-center gap-1 text-gray-400 text-[10px] mt-1">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    <span>Promo {anoDe(grad.graduationDate)}</span>
                  </p>
                </div>
              </div>
            </m.li>
          ))}
        </ul>
      </div>
    </section>
  );
};
