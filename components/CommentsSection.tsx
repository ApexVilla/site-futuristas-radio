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
        <section id="community" className="py-20 bg-gray-50 border-t border-gray-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-12">
                    <Reveal variant="zoom-in">
                        <div className="inline-flex items-center justify-center p-3 bg-red-50 text-vinotinto rounded-full mb-4">
                            <Users size={24} />
                        </div>
                        <div className="flex justify-center mb-3">
                            <TextReveal
                                text="Comunidad Estudiantil"
                                className="font-serif text-3xl md:text-4xl font-bold text-gray-900"
                            />
                        </div>
                        <p className="text-vinotinto font-medium text-lg mt-2">
                            Espacio para tus dudas, sugerencias y comentarios. Tu voz es importante.
                        </p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                        <Reveal variant="fade-right">
                            <div className="bg-vinotinto rounded-2xl p-6 text-white text-center">
                                <h3 className="font-serif text-xl font-bold mb-2">¡Participa!</h3>
                                <p className="text-white/80 text-sm mb-6">
                                    Ayúdanos a mejorar. Deja tus comentarios o dudas sobre nuestros cursos.
                                </p>
                                <div className="space-y-2 text-left bg-white/10 rounded-xl p-4 text-sm">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                                        <span>Comentarios generales</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                                        <span>Sugerencias</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-orange-400"></span>
                                        <span>Dudas y Preguntas</span>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-2">
                        <Reveal variant="fade-up" delay={0.2}>
                            <CommentForm onSubmit={handleAddComment} />
                            <div className="mt-8">
                                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <span>Comentarios Recientes</span>
                                    <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                                        {comments.length}
                                    </span>
                                </h3>
                                <CommentList comments={comments} />
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CommentsSection;
