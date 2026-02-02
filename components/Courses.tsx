import React, { useState } from 'react';
import { Mic, Speech, BookA, Radio, Podcast, Tv, UserCheck, Newspaper, ArrowRight, Star, Users } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import { courses } from '../data';
import CourseModal from './CourseModal';
import { Course } from '../types';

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
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (course: Course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCourse(null), 300); // Clear data after animation
  };

  return (
    <section id="courses" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal variant="zoom-in">
            <div className="flex flex-col items-center gap-2 mb-4">
              <TextReveal
                text="Nuestra Oferta"
                className="font-serif text-4xl md:text-5xl font-bold text-gray-900"
              />
              <TextReveal
                text="Académica"
                className="font-serif text-4xl md:text-5xl font-bold text-vinotinto"
                delay={0.5}
              />
              <TextReveal
                text="Cursos Presenciales y Online"
                className="font-serif text-4xl md:text-5xl font-bold text-vinotinto"
                delay={0.7}
              />
            </div>
            <p className="text-lg text-gray-600">
              Programas de excelencia diseñados para que tú potencies tus habilidades comunicativas y alcances el máximo nivel profesional.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={0.1 * index} variant="fade-up" className="h-full">
              <div className={`group bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border h-full flex flex-col overflow-hidden relative ${course.isPromo ? 'border-red-500 ring-4 ring-red-500/10 md:scale-105 z-10' : 'border-gray-100'}`}>
                {/* Promo Badge */}
                {course.isPromo && (
                  <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-red-600 to-vinotinto text-white text-xs font-bold py-1 text-center uppercase tracking-widest shadow-md z-30">
                    Oferta Única 3 en 1
                  </div>
                )}

                {/* Popular Badge based on students (only if not promo, or standard loc) */}
                {!course.isPromo && course.students && course.students > 800 && (
                  <div className="absolute top-4 left-4 z-20 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Más Solicitado
                  </div>
                )}

                {/* Course Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    loading="lazy"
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
                  <button
                    onClick={() => handleOpenModal(course)}
                    className="flex items-center gap-2 text-sm font-bold text-vinotinto uppercase tracking-wide group-hover:gap-3 transition-all mt-auto pt-4 border-t border-gray-100"
                  >
                    Más información
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <CourseModal
        course={selectedCourse}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section >
  );
};

export default Courses;