import React from 'react';
import { Mic, Speech, BookA, Radio, Podcast, Tv, UserCheck, Newspaper, ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { Course } from '../types';

const courses: Course[] = [
  { id: '1', title: 'Locución Profesional', description: 'Domina las técnicas vocales para radio, TV y medios digitales.', icon: 'Mic' },
  { id: '2', title: 'Oratoria', description: 'Vence el miedo escénico y habla con seguridad ante cualquier público.', icon: 'Speech' },
  { id: '3', title: 'Dicción', description: 'Mejora tu pronunciación y elimina vicios del lenguaje.', icon: 'BookA' },
  { id: '4', title: 'Comunicación Efectiva', description: 'Estrategias para transmitir mensajes claros, asertivos y persuasivos.', icon: 'UserCheck' },
  { id: '5', title: 'Producción de Radio', description: 'Aprende a crear, estructurar y dirigir programas de radio exitosos.', icon: 'Radio' },
  { id: '6', title: 'Spot Publicitario', description: 'Técnicas de interpretación para comerciales de Radio y TV.', icon: 'Tv' },
  { id: '7', title: 'Podcast', description: 'Crea, produce y monetiza tu propio contenido en audio.', icon: 'Podcast' },
  { id: '8', title: 'Periodismo', description: 'Fundamentos para la investigación y presentación de noticias.', icon: 'Newspaper' },
];

const getIcon = (name: string) => {
  const icons: { [key: string]: React.ReactNode } = {
    Mic: <Mic size={32} />,
    Speech: <Speech size={32} />,
    BookA: <BookA size={32} />,
    Radio: <Radio size={32} />,
    Podcast: <Podcast size={32} />,
    Tv: <Tv size={32} />,
    UserCheck: <UserCheck size={32} />,
    Newspaper: <Newspaper size={32} />,
  };
  return icons[name] || <Mic size={32} />;
};

const Courses: React.FC = () => {
  return (
    <section id="courses" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal variant="zoom-in">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nuestra Oferta <span className="text-vinotinto">Académica</span>
            </h2>
            <p className="text-lg text-gray-600">
              Programas diseñados para potenciar tus habilidades comunicativas al máximo nivel profesional.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={0.1 * index} variant="fade-up" className="h-full">
              <div className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 h-full flex flex-col">
                <div className="mb-6 p-4 bg-red-50 text-vinotinto rounded-2xl w-fit group-hover:bg-vinotinto group-hover:text-white transition-colors duration-300">
                  {course.icon && getIcon(course.icon)}
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-red-brand transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 mb-6 text-sm flex-grow">
                  {course.description}
                </p>
                <button className="flex items-center gap-2 text-sm font-bold text-vinotinto uppercase tracking-wide group-hover:gap-3 transition-all">
                  Más información
                  <ArrowRight size={16} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;