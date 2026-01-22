import React from 'react';
import { Mic, Speech, BookA, Radio, Podcast, Tv, UserCheck, Newspaper, ArrowRight, Star, Users } from 'lucide-react';
import { Reveal } from './Reveal';
import { Course } from '../types';

const courses: Course[] = [
  { id: '1', title: 'Locución Profesional', description: 'Domina las técnicas vocales para radio, TV y medios digitales.', icon: 'Mic', image: '/course-locution.png', rating: 4.9, students: 1250 },
  { id: '2', title: 'Oratoria', description: 'Vence el miedo escénico y habla con seguridad ante cualquier público.', icon: 'Speech', image: '/course-oratory.png', rating: 4.8, students: 890 },
  { id: '3', title: 'Dicción', description: 'Mejora tu pronunciación y elimina vicios del lenguaje.', icon: 'BookA', image: '/course-diction.png', rating: 4.7, students: 650 },
  { id: '4', title: 'Comunicación Efectiva', description: 'Estrategias para transmitir mensajes claros, asertivos y persuasivos.', icon: 'UserCheck', image: '/course-communication.png', rating: 4.8, students: 720 },
  { id: '5', title: 'Producción de Radio', description: 'Aprende a crear, estructurar y dirigir programas de radio exitosos.', icon: 'Radio', image: '/course-production.png', rating: 4.9, students: 450 },
  { id: '6', title: 'Spot Publicitario', description: 'Técnicas de interpretación para comerciales de Radio y TV.', icon: 'Tv', image: '/course-spot.png', rating: 4.7, students: 340 },
  { id: '7', title: 'Podcast', description: 'Crea, produce y monetiza tu propio contenido en audio.', icon: 'Podcast', image: '/course-podcast.png', rating: 4.8, students: 1100 },
  { id: '8', title: 'Periodismo', description: 'Fundamentos para la investigación y presentación de noticias.', icon: 'Newspaper', image: '/course-journalism.png', rating: 4.6, students: 580 },
];

const getIcon = (name: string) => {
  const icons: { [key: string]: React.ReactNode } = {
    Mic: <Mic size={24} />,
    Speech: <Speech size={24} />,
    BookA: <BookA size={24} />,
    Radio: <Radio size={24} />,
    Podcast: <Podcast size={24} />,
    Tv: <Tv size={24} />,
    UserCheck: <UserCheck size={24} />,
    Newspaper: <Newspaper size={24} />,
  };
  return icons[name] || <Mic size={24} />;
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
              <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 h-full flex flex-col overflow-hidden relative">
                {/* Popular Badge based on students */}
                {course.students && course.students > 800 && (
                  <div className="absolute top-4 left-4 z-20 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Más Solicitado
                  </div>
                )}

                {/* Course Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-vinotinto shadow-md z-10">
                    {course.icon && getIcon(course.icon)}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
                    <div className="flex items-center gap-1 text-yellow-500 font-bold">
                      <Star size={14} fill="currentColor" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{course.students} alumnos</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-xl text-gray-900 mb-3 group-hover:text-red-brand transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-sm flex-grow line-clamp-3">
                    {course.description}
                  </p>
                  <button className="flex items-center gap-2 text-sm font-bold text-vinotinto uppercase tracking-wide group-hover:gap-3 transition-all mt-auto pt-4 border-t border-gray-100">
                    Más información
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;