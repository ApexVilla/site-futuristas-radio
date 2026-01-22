import React, { useState } from 'react';
import { Send, MessageSquarePlus, AlertCircle, HelpCircle, MessageCircle } from 'lucide-react';
import { CommentType } from '../types';

interface CommentFormProps {
    onSubmit: (authorIdx: string, content: string, type: CommentType) => void;
}

const CommentForm: React.FC<CommentFormProps> = ({ onSubmit }) => {
    const [name, setName] = useState('');
    const [content, setContent] = useState('');
    const [type, setType] = useState<CommentType>('comentario');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !content.trim()) return;

        onSubmit(name, content, type);
        setName('');
        setContent('');
        setType('comentario');
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
            <div className="flex items-center gap-2 mb-6">
                <MessageSquarePlus className="text-vinotinto" size={24} />
                <h3 className="text-xl font-bold text-gray-800 font-serif">Deja tu aporte</h3>
            </div>

            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-brand focus:border-transparent outline-none transition-all"
                            placeholder="Tu nombre"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value as CommentType)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-brand focus:border-transparent outline-none transition-all appearance-none bg-white"
                        >
                            <option value="comentario">Comentario</option>
                            <option value="sugerencia">Sugerencia</option>
                            <option value="duda">Duda / Pregunta</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-red-brand focus:border-transparent outline-none transition-all resize-none"
                        placeholder="Escribe tu comentario, duda o sugerencia aquí..."
                        required
                    />
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="px-6 py-2.5 bg-vinotinto text-white rounded-lg font-semibold hover:bg-vinotinto-dark transition-colors flex items-center gap-2"
                    >
                        <Send size={18} />
                        Enviar
                    </button>
                </div>
            </div>
        </form>
    );
};

export default CommentForm;
