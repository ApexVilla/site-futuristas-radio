import React from 'react';
import { Mic, Speech, BookA, Radio, Podcast, Tv, UserCheck, Newspaper, ArrowRight, Globe, Layers } from 'lucide-react';
import { m } from 'framer-motion';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import { courses } from '../data';
import { Link } from './Router';
import { FOCO_ESCURO } from './foco';
import { imageProps, fallbackTo } from '../images';
import { COURSE_MODALITY } from '../lib/site';

// Card: 1/3 da largura util (~384 px) em lg, metade em md, largura total no celular.
const CARD_SIZES = '(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw';

const ICONES: Record<string, React.ElementType> = { Mic, Speech, BookA, Radio, Podcast, Tv, UserCheck, Newspaper };

const getIcon = (name: string) => {
  const Icone = ICONES[name] || Mic;
  return <Icone size={24} aria-hidden="true" />;
};

export const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-24 bg-gradient-to-b from-[#1C1D21] to-[#121316] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal variant="zoom-in">
            <div className="flex flex-col items-center gap-2 mb-4">
              <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/25 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-2">
                Programas de Capacitación
              </span>
              {/* Um único h2 (antes eram dois: "Nuestra Oferta" e "Académica"). */}
              <h2 className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mb-2">
                <TextReveal
                  as="span"
                  text="Nuestra Oferta"
                  className="font-serif text-3xl md:text-5xl font-bold text-white"
                />
                <TextReveal
                  as="span"
                  text="Académica"
                  className="font-serif text-3xl md:text-5xl font-bold text-[#D4AF37]"
                  delay={0.5}
                />
              </h2>
              <p className="text-lg text-gray-400">
                Programas de excelencia certificada, {COURSE_MODALITY}, diseñados para potenciar tus habilidades de locución, oratoria, producción para radio, periodismo y podcast.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={0.1 * index} variant="fade-up" className="h-full">
              <m.div
                whileHover={{ y: -12, transition: { duration: 0.4, ease: "easeOut" } }}
                className="group bg-[#1C1D21]/90 rounded-3xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.3)] hover:shadow-[0_40px_80px_-15px_rgba(128,0,32,0.4)] transition-[box-shadow,border-color] duration-500 border border-white/5 h-full flex flex-col overflow-hidden relative"
              >
                {/* Sem selos de promoção, "Más Solicitado", notas nem número de alunos:
                    dados não confirmados pelo dono (29/10/2026). */}
                {/* Course Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    {...imageProps(course.image || '/img/course-locution.webp', CARD_SIZES)}
                    alt={course.imageAlt ?? course.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    onError={fallbackTo('/img/course-locution.webp')}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1C1D21] via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                  <div aria-hidden="true" className="absolute top-6 right-6 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl text-white shadow-2xl z-10 transform group-hover:rotate-12 transition-all duration-500">
                    {course.icon && getIcon(course.icon)}
                  </div>
                </div>

                <div className="p-8 md:p-10 flex flex-col flex-grow">
                  {/* Mesma linha onde ficavam nota e alunos: agora nível (se houver) e modalidade.
                      text-gray-400 (já usado no site): o gray-500 a 12 px tinha contraste 3,5:1 sobre o cartão. */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-[12px] font-black uppercase tracking-[0.2em] text-gray-400">
                    {course.level && (
                      <div className="flex items-center gap-2 text-[#D4AF37]">
                        <Layers size={16} className="text-[#D4AF37]" aria-hidden="true" />
                        <span>{course.level}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <Globe size={16} className="text-[#D4AF37]" aria-hidden="true" />
                      <span>{COURSE_MODALITY}</span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-2xl md:text-3xl text-white mb-4 group-hover:text-[#D4AF37] transition-colors duration-300 leading-tight">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 mb-10 text-sm leading-relaxed line-clamp-3">
                    {course.description}
                  </p>
                  
                  <Link
                    to={`/cursos/${course.slug}`}
                    className={`group/btn relative flex items-center justify-between w-full p-5 rounded-2xl bg-[#121316] hover:bg-[#800020] transition-all duration-500 mt-auto border border-white/5 overflow-hidden ${FOCO_ESCURO}`}
                  >
                    <div aria-hidden="true" className="absolute inset-0 bg-white/5 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                    <span className="relative z-10 text-xs font-black text-white uppercase tracking-[0.2em] transition-colors group-hover/btn:text-[#D4AF37] font-semibold">
                      Ver Detalles del Curso
                      {/* Os 5 links tinham o mesmo texto e destinos diferentes. */}
                      <span className="sr-only">: {course.title}</span>
                    </span>
                    <div aria-hidden="true" className="relative z-10 bg-white/5 group-hover/btn:bg-white/20 p-3 rounded-xl transition-all duration-500 shadow-sm">
                      <ArrowRight size={20} className="text-[#D4AF37] group-hover/btn:text-white transform group-hover/btn:translate-x-1 transition-all" />
                    </div>
                  </Link>
                </div>
              </m.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section >
  );
};

export default Courses;