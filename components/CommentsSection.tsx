import React, { useState } from 'react';
import CommentForm from './CommentForm';
import CommentList from './CommentList';
import { Comment, CommentType } from '../types';
import { Users } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';

const CommentsSection: React.FC = () => {
    // MOCK STATE - In a real app with Supabase, this would be fetched from the DB
    const [comments, setComments] = useState<Comment[]>([
        {
            id: '1',
            author_name: 'María González',
            content: '¡Excelente iniciativa! Me encantaría ver más cursos sobre producción de podcasts.',
            type: 'sugerencia',
            created_at: new Date().toISOString()
        },
        {
            id: '2',
            author_name: 'Carlos Rodríguez',
            content: '¿Cuándo abren las inscripciones para el próximo curso de locución?',
            type: 'duda',
            created_at: new Date().toISOString()
        }
    ]);

    const handleAddComment = (author_name: string, content: string, type: CommentType) => {
        const newComment: Comment = {
            id: Math.random().toString(36).substr(2, 9),
            author_name,
            content,
            type,
            created_at: new Date().toISOString()
        };

        setComments([newComment, ...comments]);
    };

    return (
        <section id="community" className="py-24 bg-gray-50 border-t border-gray-100 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <Reveal variant="zoom-in">
                        <div className="inline-flex items-center justify-center p-4 bg-red-50 text-vinotinto rounded-2xl mb-6 shadow-sm">
                            <Users size={32} />
                        </div>
                        <div className="flex justify-center mb-4">
                            <TextReveal
                                text="Comunidad Estudiantil"
                                className="font-serif text-4xl md:text-6xl font-bold text-gray-900 leading-tight"
                            />
                        </div>
                        <p className="text-gray-500 font-medium text-xl max-w-2xl mx-auto">
                            Espacio para tus dudas, sugerencias y comentarios. <span className="text-vinotinto font-bold">Tu voz es el motor de nuestra mejora.</span>
                        </p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Left Info Card */}
                    <div className="lg:col-span-4 xl:col-span-3">
                        <Reveal variant="fade-right">
                            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.05)] h-full">
                                <div className="bg-vinotinto p-4 rounded-2xl inline-block mb-6 shadow-lg shadow-vinotinto/20">
                                    <h3 className="text-white font-serif text-2xl font-bold">¡Participa!</h3>
                                </div>
                                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                    Estamos aquí para escucharte. Tu retroalimentación nos ayuda a ofrecerte una formación de excelencia.
                                </p>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4 p-4 rounded-xl bg-blue-50/50 border border-blue-100 group hover:bg-blue-50 transition-colors">
                                        <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                                        <span className="text-blue-900 font-bold uppercase tracking-widest text-[10px]">Comentarios generales</span>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 rounded-xl bg-yellow-50/50 border border-yellow-100 group hover:bg-yellow-50 transition-colors">
                                        <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"></div>
                                        <span className="text-yellow-900 font-bold uppercase tracking-widest text-[10px]">Sugerencias Directas</span>
                                    </div>
                                    <div className="flex items-center gap-4 p-4 rounded-xl bg-orange-50/50 border border-orange-100 group hover:bg-orange-50 transition-colors">
                                        <div className="w-3 h-3 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                                        <span className="text-orange-900 font-bold uppercase tracking-widest text-[10px]">Dudas y Preguntas</span>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Right Form & List Area */}
                    <div className="lg:col-span-8 xl:col-span-9 space-y-12">
                        <Reveal variant="fade-up" delay={0.2}>
                            <div className="bg-white rounded-3xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden">
                                <div className="bg-gray-50 border-b border-gray-100 px-8 py-4">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Formulario de Interacción</span>
                                </div>
                                <div className="p-8">
                                    <CommentForm onSubmit={handleAddComment} />
                                </div>
                            </div>
                        </Reveal>

                        <Reveal variant="fade-up" delay={0.4}>
                            <div className="pt-4">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="font-serif text-3xl font-bold text-gray-900 flex items-center gap-4">
                                        Comentarios Recientes
                                        <span className="bg-vinotinto text-white px-4 py-1 rounded-full text-sm font-sans font-bold shadow-lg shadow-vinotinto/20">
                                            {comments.length}
                                        </span>
                                    </h3>
                                    <div className="h-px flex-grow mx-8 bg-gray-200 hidden sm:block"></div>
                                </div>
                                <div className="pt-4">
                                    <CommentList comments={comments} />
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CommentsSection;
