import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, BookOpen, Star } from 'lucide-react';
import { Course } from '../types';

interface CourseModalProps {
    course: Course | null;
    isOpen: boolean;
    onClose: () => void;
}

const CourseModal: React.FC<CourseModalProps> = ({ course, isOpen, onClose }) => {
    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!course) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
                    >
                        {/* Modal Container */}
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden relative flex flex-col md:flex-row max-h-[90vh]"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white transition-colors"
                            >
                                <X size={20} />
                            </button>

                            {/* Image Section (Left/Top) */}
                            <div className="w-full md:w-2/5 relative h-48 md:h-auto">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8">
                                    <h3 className="text-white font-serif text-2xl md:text-3xl font-bold mb-2">
                                        {course.title}
                                    </h3>
                                    <div className="flex flex-col gap-1">
                                        <div className="flex items-center gap-2 text-yellow-400 font-bold">
                                            <Star size={18} fill="currentColor" />
                                            <span>{course.rating} / 5.0</span>
                                        </div>
                                        <div className="text-white font-medium bg-red-600/80 backdrop-blur-sm px-3 py-1 rounded-full self-start inline-block">
                                            Valor: ${course.price}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content Section (Right/Bottom) */}
                            <div className="w-full md:w-3/5 p-6 md:p-8 overflow-y-auto custom-scrollbar">

                                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <BookOpen className="text-vinotinto" size={24} />
                                    Lo que aprenderás
                                </h4>

                                {course.learningOutcomes && course.learningOutcomes.length > 0 ? (
                                    <ul className="grid grid-cols-1 gap-3 mb-8">
                                        {course.learningOutcomes.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3 text-gray-700 text-sm md:text-base bg-gray-50 p-3 rounded-lg border border-gray-100">
                                                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-0.5" size={18} />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-500 italic mb-8">Contenido detallado próximamente.</p>
                                )}

                                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Star className="text-yellow-500" size={24} />
                                    Beneficios del curso
                                </h4>

                                {course.benefits && course.benefits.length > 0 ? (
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                                        {course.benefits.map((item, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-gray-700 text-sm font-medium">
                                                <span className="w-2 h-2 bg-vinotinto rounded-full flex-shrink-0"></span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-500 italic mb-8">Información de beneficios detallada próximamente.</p>
                                )}

                                <div className="mt-auto pt-6 border-t border-gray-100 flex justify-end">
                                    <a
                                        href="https://wa.me/584121110878?text=Hola,%20me%20interesa%20inscribirme%20en%20el%20curso%20de%20"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="px-6 py-3 bg-vinotinto text-white rounded-lg font-bold hover:bg-vinotinto-dark transition-colors shadow-lg shadow-vinotinto/30 flex items-center gap-2"
                                    >
                                        Inscribirme ahora
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CourseModal;
