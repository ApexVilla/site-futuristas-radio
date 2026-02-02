import React from 'react';
import { Mic2, Award, Users, BookOpen } from 'lucide-react';
import { Reveal } from './Reveal';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <Reveal variant="slide-right">
              <h4 className="text-vinotinto font-bold uppercase tracking-wider text-sm mb-2">¿Quiénes somos?</h4>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6">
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
                  <BookOpen className="text-red-brand" size={20} />
                  Nuestra metodología teórica y práctica
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-medium text-gray-700">
                  {['Correcta dicción y vocalización', 'Dominio de la voz y la expresión oral', 'Comunicación efectiva y persuasiva', 'Producción radial y multimedia', 'Desarrollo de la confianza'].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-vinotinto rounded-full"></span>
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
                    src="/about-1.png"
                    alt="Micrófono profesional"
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
                    src="/about-2.png"
                    alt="Estudiante en cabina"
                    className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700 aspect-[3/4]"
                  />
                </div>
              </div>
            </Reveal>

            {/* Floating Stats */}
            <div className="absolute -bottom-24 -left-6 md:-left-12 hidden md:block z-10">
              <Reveal delay={0.8} variant="zoom-in">
                <div className="bg-white p-6 rounded-xl shadow-xl border border-gray-100 max-w-xs">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-red-50 p-3 rounded-full text-vinotinto">
                      <Award size={24} />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">21+</p>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Años de experiencia</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-red-50 p-3 rounded-full text-vinotinto">
                      <Users size={24} />
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-gray-900">1000+</p>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Egresados Exitosos</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;