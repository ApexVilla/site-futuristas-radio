import React, { useState } from 'react';
import { GraduationCap, Filter, Plus, Upload } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import GraduateCard from './GraduateCard';
import { courses, initialGraduates } from '../data';
import { Graduate } from '../types';

const Graduates: React.FC = () => {
    const [graduates, setGraduates] = useState<Graduate[]>(initialGraduates);
    const [selectedCourse, setSelectedCourse] = useState<string>('all');
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [newName, setNewName] = useState('');
    const [newCourseId, setNewCourseId] = useState('');
    const [newDate, setNewDate] = useState('');
    const [newComment, setNewComment] = useState('');

    const filteredGraduates = selectedCourse === 'all'
        ? graduates
        : graduates.filter(g => g.courseId === selectedCourse);

    const handleAddGraduate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newName || !newCourseId || !newDate) return;

        const newGraduate: Graduate = {
            id: Math.random().toString(36).substr(2, 9),
            name: newName,
            courseId: newCourseId,
            graduationDate: newDate,
            comment: newComment,
            // Should be a real upload in prod, here we mock or use a placeholder if empty
            // image: '' 
        };

        setGraduates([newGraduate, ...graduates]);
        setNewName('');
        setNewCourseId('');
        setNewDate('');
        setNewComment('');
        setShowForm(false);
    };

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
                    <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                        <Filter size={20} className="text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">Filtrar por curso:</span>
                        <select
                            value={selectedCourse}
                            onChange={(e) => setSelectedCourse(e.target.value)}
                            className="bg-transparent border-none focus:ring-0 text-sm font-semibold text-gray-900 cursor-pointer outline-none"
                        >
                            <option value="all">Todos los cursos</option>
                            {courses.map(course => (
                                <option key={course.id} value={course.id}>{course.title}</option>
                            ))}
                        </select>
                    </div>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center gap-2 px-4 py-2 bg-vinotinto text-white rounded-lg hover:bg-vinotinto-dark transition-colors text-sm font-medium shadow-sm"
                    >
                        <Plus size={18} />
                        {showForm ? 'Cancelar Registro' : 'Registrar Graduado'}
                    </button>
                </div>

                {showForm && (
                    <Reveal variant="fade-down" className="mb-12">
                        <form onSubmit={handleAddGraduate} className="bg-gray-50 p-6 rounded-xl border border-gray-100 shadow-inner">
                            <h3 className="font-bold text-lg mb-4 text-gray-800">Registrar Nuevo Graduado</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                                    <input
                                        type="text"
                                        required
                                        value={newName}
                                        onChange={e => setNewName(e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vinotinto focus:border-transparent outline-none"
                                        placeholder="Ej: Juan Pérez"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Curso Finalizado</label>
                                    <select
                                        required
                                        value={newCourseId}
                                        onChange={e => setNewCourseId(e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vinotinto focus:border-transparent outline-none bg-white"
                                    >
                                        <option value="">Seleccionar curso...</option>
                                        {courses.map(c => (
                                            <option key={c.id} value={c.id}>{c.title}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de Graduación</label>
                                    <input
                                        type="date"
                                        required
                                        value={newDate}
                                        onChange={e => setNewDate(e.target.value)}
                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vinotinto focus:border-transparent outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Foto (URL)</label>
                                    <div className="flex gap-2">
                                        <div className="relative flex-grow">
                                            <input
                                                type="text"
                                                disabled
                                                placeholder="Subida de imágenes deshabilitada en demo"
                                                className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-gray-100 text-gray-500 cursor-not-allowed"
                                            />
                                            <Upload className="absolute right-3 top-2.5 text-gray-400" size={18} />
                                        </div>
                                    </div>
                                    <span className="text-xs text-orange-500">* Funcionalidad limitada en demo</span>
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Testimonio (Opcional)</label>
                                <textarea
                                    value={newComment}
                                    onChange={e => setNewComment(e.target.value)}
                                    rows={2}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-vinotinto focus:border-transparent outline-none resize-none"
                                    placeholder="Breve comentario sobre su experiencia..."
                                />
                            </div>
                            <div className="flex justify-end">
                                <button type="submit" className="px-6 py-2 bg-vinotinto text-white rounded-lg font-bold hover:bg-vinotinto-dark transition-colors">
                                    Guardar Graduado
                                </button>
                            </div>
                        </form>
                    </Reveal>
                )}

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
