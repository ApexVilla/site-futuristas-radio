import React from 'react';
import { m } from 'framer-motion';
import { Award, Mic, BookOpen, Briefcase, Sparkles, Globe } from 'lucide-react';

export const Benefits: React.FC = () => {
  const benefitsList = [
    {
      icon: <Award className="w-8 h-8 text-[#D4AF37]" aria-hidden="true" />,
      title: 'Docentes UCV y LUZ',
      description: 'Aprende directamente de profesionales activos con títulos universitarios oficiales y más de 20 años de experiencia en las principales emisoras de Venezuela.'
    },
    {
      icon: <Mic className="w-8 h-8 text-[#D4AF37]" aria-hidden="true" />,
      title: 'Práctica con Corrección del Profesor',
      description: 'Grabas tus ejercicios de lectura, dicción y locución, y el profesor los corrige para que perfecciones tu forma de hablar ante el micrófono.'
    },
    {
      icon: <BookOpen className="w-8 h-8 text-[#D4AF37]" aria-hidden="true" />,
      title: 'Material Premium Exclusivo',
      description: 'Recibe guías teóricas completas, cuadernillos de trabalenguas y prácticas de dicción tanto en formato digital de por vida como impresos.'
    },
    {
      icon: <Briefcase className="w-8 h-8 text-[#D4AF37]" aria-hidden="true" />,
      title: 'Bolsa de Empleo y Castings',
      description: 'Acceso a castings comerciales exclusivos y bolsa de trabajo activa para agencias de publicidad nacionales e internacionales y radios locales.'
    },
    {
      icon: <Globe className="w-8 h-8 text-[#D4AF37]" aria-hidden="true" />,
      title: 'Clases 100% Online',
      description: 'Estudia desde cualquier ciudad de Venezuela o de Latinoamérica: las guías, los audios del profesor y la corrección de tus prácticas llegan por vía digital.'
    },
    {
      icon: <Sparkles className="w-8 h-8 text-[#D4AF37]" aria-hidden="true" />,
      title: 'Certificación Profesional',
      description: 'Certificado de validez curricular internacional, avalado por marcas del grupo radial de capacitación y firmas de locutores certificados.'
    }
  ];

  return (
    <section id="beneficios" className="py-20 bg-gradient-to-b from-[#1C1D21] to-[#121316] relative overflow-hidden">
      {/* Decorative backdrop elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/25 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
              ¿Por qué elegirnos?
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              La Academia de Comunicación Más <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF] to-[#D4AF37]">Prestigiosa de Venezuela</span>
            </h2>
            <p className="text-gray-400 text-lg">
              No solo enseñamos oratoria y locución; transformamos por completo tu seguridad, expresión corporal e identidad vocal con un estándar académico riguroso y de alto nivel.
            </p>
          </m.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsList.map((benefit, index) => (
            <m.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-[#1C1D21]/80 backdrop-blur-md p-8 rounded-2xl border border-white/5 hover:border-[#D4AF37]/35 transition-colors duration-300 shadow-xl group relative overflow-hidden"
            >
              {/* Card accent hover line */}
              <div aria-hidden="true" className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              <div className="bg-white/5 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#800020]/20 transition-colors duration-300">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#D4AF37] transition-colors duration-300">
                {benefit.title}
              </h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {benefit.description}
              </p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};
