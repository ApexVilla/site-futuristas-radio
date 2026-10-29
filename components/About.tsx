import React from 'react';
import { Award, Users, BookOpen } from 'lucide-react';
import { m } from 'framer-motion';
import { Reveal } from './Reveal';
import { imageProps } from '../images';

// Cada foto ocupa meia coluna: ~290 px a partir de lg, metade da tela abaixo disso.
const ABOUT_SIZES = '(min-width: 1024px) 290px, 50vw';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <Reveal variant="slide-right">
              {/* Antetítulo, não um título: um h4 antes do h2 quebrava a ordem dos títulos. */}
              <p className="text-vinotinto font-bold uppercase tracking-wider text-sm mb-2">¿Quiénes somos?</p>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Pasión, Ética y <span className="text-vinotinto">Profesionalismo</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2} variant="fade-up">
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  La Academia de Locución <strong>“Futuristas de la Radio”</strong> es una institución con más de 21 años de trayectoria dedicada a la formación integral de locutores, comunicadores, oradores, conferencistas, periodistas y productores de radio, comprometidos con la excelencia, la ética y el profesionalismo en el uso de la palabra.
                </p>
                <p>
                  Nacimos con la misión de formar profesionales en el área de la comunicación con voces sólidas, seguras y elocuentes. Capaces de Comunicar con impacto, credibilidad, responsabilidad y Profesionalismo en los diferentes medios de comunicación tradicional y digitales.
                </p>
                <p>
                  A lo largo de más de dos décadas, hemos preparado a jóvenes, adultos y profesionales que hoy se desempeñan en emisoras de radio, medios digitales, televisión, podcast, eventos corporativos, conferencias y proyectos comunicacionales, convirtiéndose en referentes de la comunicación efectiva.
                </p>
              </div>
            </Reveal>

            {/* Methodology List */}
            <Reveal delay={0.4} variant="zoom-in">
              <div className="mt-8 bg-gray-50 p-6 rounded-xl border-l-4 border-vinotinto shadow-sm">
                <h3 className="font-bold text-lg mb-4 text-gray-800 flex items-center gap-2">
                  <BookOpen className="text-red-brand" size={20} aria-hidden="true" />
                  Nuestra metodología teórica y práctica
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-gray-700">
                  {['Correcta dicción y vocalización', 'Dominio de la voz y la expresión oral', 'Comunicación efectiva y persuasiva', 'Producción radial y multimedia', 'Desarrollo de la confianza'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span aria-hidden="true" className="w-1.5 h-1.5 bg-vinotinto rounded-full shrink-0"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.6} variant="fade-up">
              <p className="italic text-gray-500 border-l-2 border-gray-300 pl-4">
                "En Futuristas de la Radio, creemos que la comunicación es una herramienta poderosa para transformar vidas."
              </p>
            </Reveal>
          </div>

          {/* Image/Visuals */}
          <div className="relative">
            <Reveal delay={0.4} variant="slide-left" duration={0.8}>
              <Reveal variant="zoom-in" delay={0.3}>
                <div className="mb-6 text-center">
                  <p className="font-serif italic font-bold text-gray-800 text-lg leading-relaxed">
                    "Porque de tal manera amó Dios al mundo, que ha dado a su hijo unigenito, para que todo aquel que en él creé, no se pierda, mas tenga vida eterna."
                  </p>
                  <p className="font-serif font-bold text-vinotinto mt-2">Juan 3: 16</p>
                </div>
              </Reveal>
              <div className="grid grid-cols-2 gap-4 items-center">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-vinotinto/20">
                  <img
                    {...imageProps('/img/about-1.webp', ABOUT_SIZES)}
                    alt="Micrófono de condensador con filtro antipop en un estudio de grabación"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700 aspect-[3/4]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
                    <div className="text-white">
                      <p className="font-serif text-xl font-bold mb-1">Tu voz</p>
                      <p className="text-gray-300 text-sm">Es tu marca personal</p>
                    </div>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-vinotinto/20">
                  <img
                    {...imageProps('/img/about-2.webp', ABOUT_SIZES)}
                    alt="Estudiante de locución con audífonos grabando su voz frente a un micrófono"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700 aspect-[3/4]"
                  />
                </div>
              </div>
            </Reveal>

            {/* Floating Stats */}
            <div className="absolute -bottom-24 -left-6 md:-left-12 hidden md:block z-10">
              <Reveal delay={0.8} variant="zoom-in">
                <m.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="relative group lg:max-w-xs"
                >
                  {/* Decorative Gradient Border Glow */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-vinotinto to-red-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

                  <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-[0_20px_50px_rgba(114,47,55,0.15)] border border-white/50 flex flex-col gap-6">
                    {/* Stat 1 */}
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <div className="absolute inset-0 bg-vinotinto/20 blur-lg rounded-full"></div>
                        <div className="relative bg-gradient-to-br from-vinotinto/10 to-red-50 p-4 rounded-xl text-vinotinto shadow-inner border border-vinotinto/5">
                          <Award size={28} strokeWidth={1.5} aria-hidden="true" />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-4xl font-bold text-gray-900 tracking-tighter">21+</span>
                        <span className="text-[10px] text-vinotinto font-bold uppercase tracking-[0.2em]">Años de experiencia</span>
                      </div>
                    </div>

                    {/* Divider */}
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

                    {/* Stat 2 */}
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <div className="absolute inset-0 bg-red-500/10 blur-lg rounded-full"></div>
                        <div className="relative bg-gradient-to-br from-red-50 to-white p-4 rounded-xl text-vinotinto shadow-inner border border-red-100">
                          <Users size={28} strokeWidth={1.5} aria-hidden="true" />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-4xl font-bold text-gray-900 tracking-tighter">1000+</span>
                        <span className="text-[10px] text-vinotinto font-bold uppercase tracking-[0.2em]">Egresados Exitosos</span>
                      </div>
                    </div>
                  </div>
                </m.div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;