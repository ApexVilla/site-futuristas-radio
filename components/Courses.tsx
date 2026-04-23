import React, { useState } from 'react';
import { Mic, Speech, BookA, Radio, Podcast, Tv, UserCheck, Newspaper, ArrowRight, Star, Users } from 'lucide-react';
import { motion } from 'framer-motion';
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
                className="font-serif text-3xl md:text-5xl font-bold text-gray-900"
              />
              <TextReveal
                text="Académica"
                className="font-serif text-3xl md:text-5xl font-bold text-vinotinto"
                delay={0.5}
              />
              <TextReveal
                text="Cursos Presenciales y Online"
                className="font-serif text-2xl md:text-5xl font-bold text-vinotinto"
                delay={0.7}
              />
            </div>
            <p className="text-lg text-gray-600">
              Programas de excelencia diseñados para que tú potencies tus habilidades comunicativas y alcances el máximo nivel profesional.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={0.1 * index} variant="fade-up" className="h-full">
              <motion.div
                whileHover={{ y: -12, transition: { duration: 0.4, ease: "easeOut" } }}
                className={`group bg-white rounded-3xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_40px_80px_-15px_rgba(114,47,55,0.3)] transition-all duration-500 border h-full flex flex-col overflow-hidden relative ${course.isPromo ? 'border-red-500 ring-8 ring-red-500/5 md:scale-[1.02] z-10' : 'border-gray-100'}`}
              >
                {/* Promo Badge */}
                {course.isPromo && (
                  <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-red-600 via-vinotinto to-red-600 text-white text-[11px] font-black py-2 text-center uppercase tracking-[0.3em] shadow-lg z-30 animate-gradient-x">
                    Oferta Única 3 en 1
                  </div>
                )}

                {/* Popular Badge */}
                {!course.isPromo && course.students && course.students > 800 && (
                  <div className="absolute top-6 left-6 z-20 bg-yellow-400 text-yellow-900 text-[11px] font-black px-4 py-2 rounded-full shadow-[0_6px_16px_rgba(250,204,21,0.5)] uppercase tracking-wider">
                    Más Solicitado
                  </div>
                )}

                {/* Course Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-50 transition-opacity duration-500" />
                  <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-2xl text-white shadow-2xl z-10 transform group-hover:rotate-12 transition-all duration-500">
                    {course.icon && getIcon(course.icon)}
                  </div>
                </div>

                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex items-center gap-6 mb-6 text-[12px] font-black uppercase tracking-[0.2em] text-gray-400">
                    <div className="flex items-center gap-2 text-yellow-500">
                      <Star size={16} fill="currentColor" />
                      <span>{course.rating.toFixed(1)}</span>
                    </div>
                    <div className="flex items-center gap-2 grayscale group-hover:grayscale-0 transition-all duration-700">
                      <Users size={16} className="text-vinotinto" />
                      <span>{course.students} alumnos</span>
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-2xl md:text-3xl text-gray-900 mb-4 group-hover:text-vinotinto transition-colors duration-300 leading-tight">
                    {course.title}
                  </h3>
                  <p className="text-gray-500 mb-10 text-base leading-relaxed flex-grow line-clamp-3">
                    {course.description}
                  </p>
                  
                  <button
                    onClick={() => handleOpenModal(course)}
                    className="group/btn relative flex items-center justify-between w-full p-5 rounded-2xl bg-gray-50 hover:bg-vinotinto transition-all duration-500 mt-auto border border-gray-100 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500"></div>
                    <span className="relative z-10 text-xs font-black text-gray-900 group-hover/btn:text-white uppercase tracking-[0.2em] transition-colors">
                      Más información
                    </span>
                    <div className="relative z-10 bg-white group-hover/btn:bg-white/20 p-3 rounded-xl transition-all duration-500 shadow-sm">
                      <ArrowRight size={20} className="text-vinotinto group-hover/btn:text-white transform group-hover/btn:translate-x-1 transition-all" />
                    </div>
                  </button>
                </div>
              </motion.div>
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