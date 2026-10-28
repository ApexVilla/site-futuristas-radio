import React, { useState } from 'react';
import { GraduationCap, Filter } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import GraduateCard from './GraduateCard';
import { courses, initialGraduates } from '../data';

// La lista viene de data.ts. El antiguo formulario «Registrar Graduado» era una
// demostración que solo vivía en memoria (no guardaba nada) y se retiró del
// sitio público; para publicar un egresado, se edita initialGraduates.
const Graduates: React.FC = () => {
    const [selectedCourse, setSelectedCourse] = useState<string>('all');

    const filteredGraduates = selectedCourse === 'all'
        ? initialGraduates
        : initialGraduates.filter(g => g.courseId === selectedCourse);

    return (
        <section id="graduados" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <Reveal variant="zoom-in">
                        <div aria-hidden="true" className="inline-flex items-center justify-center p-3 bg-red-50 text-vinotinto rounded-full mb-4">
                            <GraduationCap size={24} />
                        </div>
                        {/* Um único h2 (antes eram dois: "Nuestros" e "Graduados"). */}
                        <h2 className="flex flex-col items-center gap-2 mb-4">
                            <TextReveal
                                as="span"
                                text="Nuestros"
                                className="font-serif text-4xl md:text-5xl font-bold text-gray-900"
                            />
                            <TextReveal
                                as="span"
                                text="Graduados"
                                className="font-serif text-4xl md:text-5xl font-bold text-vinotinto"
                                delay={0.4}
                            />
                        </h2>
                        <p className="text-lg text-gray-600">
                            Conoce a los profesionales que se han formado en nuestra academia y están triunfando en los medios.
                        </p>
                    </Reveal>
                </div>

                <div className="mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200 max-w-full">
                        <Filter size={20} className="text-gray-500 shrink-0" aria-hidden="true" />
                        <label htmlFor="graduados-filtro-curso" className="text-sm font-medium text-gray-700 shrink-0">Filtrar por curso:</label>
                        <select
                            id="graduados-filtro-curso"
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="bg-transparent border-none focus:ring-0 text-sm font-semibold text-gray-900 cursor-pointer outline-none min-w-0 max-w-full"
                        >
                            <option value="all">Todos los cursos</option>
                            {courses.map(course => (
                                <option key={course.id} value={course.id}>{course.title}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredGraduates.length > 0 ? (
                        filteredGraduates.map((grad, idx) => (
                            <Reveal key={grad.id} delay={idx * 0.1} variant="fade-up">
                                <GraduateCard graduate={grad} />
                            </Reveal>
                        ))
                    ) : (
                        <div className="col-span-2 text-center py-12 text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                            <GraduationCap size={48} className="mx-auto mb-2 opacity-20" />
                            <p>No hay graduados registrados para este curso aún.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Graduates;
