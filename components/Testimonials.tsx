import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Calendar } from 'lucide-react';
import { initialGraduates } from '../data';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonios" className="py-20 bg-gradient-to-b from-[#121316] to-[#1C1D21] relative overflow-hidden">
      {/* Decorative backdrop elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#800020]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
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
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {initialGraduates.map((grad, index) => (
            <motion.div
              key={grad.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-[#121316]/90 p-8 rounded-2xl border border-white/5 hover:border-[#D4AF37]/25 transition-all duration-300 shadow-xl flex flex-col justify-between relative group"
            >
              <div className="absolute top-6 right-6 text-white/5 group-hover:text-[#D4AF37]/10 transition-colors duration-300">
                <Quote className="w-12 h-12" />
              </div>

              <div>
                {/* Stars and Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(grad.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>

                <p className="text-gray-300 leading-relaxed text-sm italic mb-6 relative z-10">
                  "{grad.comment}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5 mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]/30 bg-[#1C1D21] flex items-center justify-center shrink-0">
                  {grad.image ? (
                    <img
                      src={grad.image}
                      alt={grad.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback in case of missing image
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${grad.name}`;
                      }}
                    />
                  ) : (
                    <div className="text-white font-bold text-sm">
                      {grad.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="text-white font-bold text-base group-hover:text-[#D4AF37] transition-colors duration-200">
                    {grad.name}
                  </h4>
                  <p className="text-[#D4AF37] text-xs font-medium">
                    {grad.role || 'Locutor Certificado'}
                  </p>
                  <div className="flex items-center gap-1 text-gray-500 text-[10px] mt-1">
                    <Calendar className="w-3 h-3" />
                    <span>Promo {new Date(grad.graduationDate).getFullYear()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
