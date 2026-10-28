import React, { useEffect, useId, useRef } from 'react';
import { m, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, BookOpen, Star, ArrowRight } from 'lucide-react';
import { Course } from '../types';
import { MotionProvider } from './MotionProvider';
import { FOCO_CLARO } from './foco';

// Observação: este modal não é usado em nenhuma página hoje (os cursos abrem /cursos/:slug).
// Fica acessível caso volte a ser usado: diálogo modal com rótulo, Esc, foco preso e devolvido,
// e rolagem do fundo travada.

const FOCAVEIS = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface CourseModalProps {
    course: Course | null;
    isOpen: boolean;
    onClose: () => void;
}

const CourseModal: React.FC<CourseModalProps> = ({ course, isOpen, onClose }) => {
    const tituloId = useId();
    const dialogoRef = useRef<HTMLDivElement>(null);
    const fecharRef = useRef<HTMLButtonElement>(null);
    const aoFecharRef = useRef(onClose);
    aoFecharRef.current = onClose;

    // Aberto: trava a rolagem do fundo (restaurando o valor anterior), leva o foco para o botão
    // de fechar, prende o Tab dentro do diálogo, fecha com Esc e devolve o foco a quem abriu.
    useEffect(() => {
        if (!isOpen) return;
        const anterior = document.activeElement as HTMLElement | null;
        const overflowAnterior = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        fecharRef.current?.focus();
        const aoTeclar = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                aoFecharRef.current();
                return;
            }
            if (e.key !== 'Tab' || !dialogoRef.current) return;
            const itens = Array.from(dialogoRef.current.querySelectorAll(FOCAVEIS)) as HTMLElement[];
            if (!itens.length) return;
            const primeiro = itens[0];
            const ultimo = itens[itens.length - 1];
            const dentro = dialogoRef.current.contains(document.activeElement);
            if (e.shiftKey && (document.activeElement === primeiro || !dentro)) {
                e.preventDefault();
                ultimo.focus();
            } else if (!e.shiftKey && (document.activeElement === ultimo || !dentro)) {
                e.preventDefault();
                primeiro.focus();
            }
        };
        document.addEventListener('keydown', aoTeclar);
        return () => {
            document.removeEventListener('keydown', aoTeclar);
            document.body.style.overflow = overflowAnterior;
            anterior?.focus?.();
        };
    }, [isOpen]);

    if (!course) return null;

    return (
        <MotionProvider>
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-8"
                    >
                        {/* Modal Container */}
                        <m.div
                            ref={dialogoRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby={tituloId}
                            initial={{ scale: 0.9, opacity: 0, y: 40 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 40 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-5xl rounded-[2rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden relative flex flex-col md:flex-row max-h-[90vh] border border-white/20"
                        >
                            {/* Close Button */}
                            <button
                                ref={fecharRef}
                                type="button"
                                onClick={onClose}
                                className={`absolute top-6 right-6 z-50 p-3 bg-white hover:bg-gray-100 shadow-xl rounded-full text-gray-900 border border-gray-100 transition-all duration-300 active:scale-90 group ${FOCO_CLARO}`}
                                aria-label="Cerrar"
                            >
                                <X size={24} aria-hidden="true" className="group-hover:rotate-90 transition-transform duration-300" />
                            </button>

                            {/* Image Section (Left/Top) */}
                            <div className="w-full md:w-[40%] relative min-h-[300px] md:h-auto overflow-hidden">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    className="w-full h-full object-cover scale-105 transition-transform duration-[2s] hover:scale-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-vinotinto/90 via-vinotinto/40 to-transparent flex flex-col justify-end p-8 md:p-12">
                                    <m.h2
                                        id={tituloId}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.2 }}
                                        className="text-white font-serif text-3xl md:text-5xl font-bold mb-6 leading-tight drop-shadow-2xl"
                                    >
                                        {course.title}
                                    </m.h2>
                                    <div className="flex flex-col gap-4">
                                        <div className="flex items-center gap-3 text-yellow-400 font-black text-lg">
                                            <Star size={20} fill="currentColor" aria-hidden="true" />
                                            <span className="tracking-tighter">{course.rating} / 5.0 Rating</span>
                                        </div>
                                        <div className="group relative self-start">
                                            <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-yellow-500 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                                            <div className="relative text-white font-black bg-black/40 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20 text-xl tracking-tighter">
                                                Valor: <span className="text-red-400">${course.price}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Content Section (Right/Bottom) */}
                            <div className="w-full md:w-[60%] p-8 md:p-16 overflow-y-auto custom-scrollbar bg-gradient-to-br from-white to-gray-50/50">
                                <div className="space-y-12">
                                    {/* Learning Outcomes */}
                                    <section>
                                        <p className="text-xs font-black text-vinotinto uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                                            <span>Capacidades</span>
                                            <span aria-hidden="true" className="h-px flex-grow bg-vinotinto/10"></span>
                                        </p>
                                        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center gap-3">
                                            <BookOpen className="text-vinotinto" size={28} aria-hidden="true" />
                                            Lo que aprenderás
                                        </h3>

                                        {course.learningOutcomes && course.learningOutcomes.length > 0 ? (
                                            <ul className="grid grid-cols-1 gap-4">
                                                {course.learningOutcomes.map((item, idx) => (
                                                    <m.li
                                                        key={item}
                                                        initial={{ opacity: 0, y: 10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: 0.1 * idx + 0.3 }}
                                                        className="flex items-start gap-4 text-gray-700 text-base bg-white p-5 rounded-2xl shadow-sm border border-gray-100/50 hover:shadow-md hover:border-vinotinto/10 transition-all duration-300 group"
                                                    >
                                                        <div className="bg-green-50 p-1 rounded-full group-hover:bg-green-100 transition-colors">
                                                            <CheckCircle2 className="text-green-600 flex-shrink-0" size={20} aria-hidden="true" />
                                                        </div>
                                                        <span className="leading-relaxed">{item}</span>
                                                    </m.li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="text-gray-400 italic">Contenido detallado próximamente.</p>
                                        )}
                                    </section>

                                    {/* Pensum Section */}
                                    {course.pensum && course.pensum.length > 0 && (
                                        <section>
                                            <h3 className="text-xs font-black text-vinotinto uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                                                <span>Programa del Curso</span>
                                                <span aria-hidden="true" className="h-px flex-grow bg-vinotinto/10"></span>
                                            </h3>
                                            <ol className="space-y-3">
                                                {course.pensum.map((item, idx) => (
                                                    <m.li
                                                        key={item}
                                                        initial={{ opacity: 0, x: -10 }}
                                                        animate={{ opacity: 1, x: 0 }}
                                                        transition={{ delay: 0.05 * idx + 0.4 }}
                                                        className="flex items-center gap-4 text-gray-700 font-medium list-none bg-gray-50/50 p-4 rounded-xl border border-transparent hover:border-vinotinto/20 hover:bg-white transition-all"
                                                    >
                                                        <span aria-hidden="true" className="flex items-center justify-center w-8 h-8 rounded-xl bg-vinotinto text-white font-bold flex-shrink-0 text-sm shadow-lg shadow-vinotinto/20">{idx + 1}</span>
                                                        <span className="text-sm md:text-base">{item}</span>
                                                    </m.li>
                                                ))}
                                            </ol>
                                        </section>
                                    )}

                                    {/* Footer / CTA */}
                                    <div className="sticky bottom-0 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pt-12 pb-2">
                                        <div className="relative group">
                                            <div className="absolute -inset-1 bg-gradient-to-r from-vinotinto to-red-500 rounded-2xl blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
                                            <a
                                                href={`https://wa.me/584121110878?text=Hola,%20me%20interesa%20inscribirme%20en%20el%20curso%20de%20${encodeURIComponent(course.title)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`relative w-full py-5 bg-vinotinto text-white rounded-2xl font-black text-lg hover:bg-vinotinto-dark transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 uppercase tracking-widest overflow-hidden ${FOCO_CLARO}`}
                                            >
                                                <span>Inscribirme ahora</span>
                                                <div aria-hidden="true" className="bg-white/20 p-2 rounded-lg">
                                                    <ArrowRight size={20} />
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </m.div>
                    </m.div>
                </>
            )}
        </AnimatePresence>
        </MotionProvider>
    );
};

export default CourseModal;
