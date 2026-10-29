import React from 'react';
import { HelpCircle, Globe, Wallet, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';

/**
 * Preguntas frecuentes respondidas por la academia, con el mismo diseño de
 * tarjetas que tenía la lista de comentarios. Antes se mostraban comentarios
 * de ejemplo con nombres ficticios y la fecha del día; el sitio no publica
 * mensajes de visitantes, así que solo se muestra información de la academia.
 */
export interface FaqItem {
    id: string;
    topic: string;
    tone: 'orange' | 'yellow' | 'blue';
    question: string;
    answer: string;
}

const ICONS: Record<string, React.ReactNode> = {
    inscripciones: <HelpCircle size={18} className="text-orange-500" aria-hidden="true" />,
    modalidad: <Globe size={18} className="text-blue-500" aria-hidden="true" />,
    pagos: <Wallet size={18} className="text-yellow-500" aria-hidden="true" />,
    privacidad: <ShieldCheck size={18} className="text-blue-500" aria-hidden="true" />,
};

const BADGE: Record<FaqItem['tone'], string> = {
    orange: 'bg-orange-50 text-orange-700 border-orange-100',
    yellow: 'bg-yellow-50 text-yellow-700 border-yellow-100',
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
};

interface CommentListProps {
    items: FaqItem[];
}

const CommentList: React.FC<CommentListProps> = ({ items }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1} variant="fade-up">
                <article className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow h-full">
                    <div className="flex justify-between items-start gap-3 mb-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 shrink-0">
                                {ICONS[item.id] ?? <HelpCircle size={20} aria-hidden="true" />}
                            </div>
                            <h4 className="font-bold text-gray-900 leading-tight">{item.question}</h4>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border shrink-0 ${BADGE[item.tone]}`}>
                            {item.topic}
                        </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed sm:pl-[52px]">{item.answer}</p>
                </article>
            </Reveal>
        ))}
    </div>
);

export default CommentList;
