import React from 'react';
import { Comment } from '../types';
import { MessageCircle, HelpCircle, Lightbulb, User } from 'lucide-react';
import { Reveal } from './Reveal';

interface CommentListProps {
    comments: Comment[];
}

const CommentList: React.FC<CommentListProps> = ({ comments }) => {
    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'duda': return <HelpCircle size={18} className="text-orange-500" />;
            case 'sugerencia': return <Lightbulb size={18} className="text-yellow-500" />;
            default: return <MessageCircle size={18} className="text-blue-500" />;
        }
    };

    const getTypeLabel = (type: string) => {
        switch (type) {
            case 'duda': return 'Duda';
            case 'sugerencia': return 'Sugerencia';
            default: return 'Comentario';
        }
    };

    const getBadgeColor = (type: string) => {
        switch (type) {
            case 'duda': return 'bg-orange-50 text-orange-700 border-orange-100';
            case 'sugerencia': return 'bg-yellow-50 text-yellow-700 border-yellow-100';
            default: return 'bg-blue-50 text-blue-700 border-blue-100';
        }
    };

    if (comments.length === 0) {
        return (
            <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                <MessageCircle className="mx-auto text-gray-300 mb-3" size={48} />
                <p className="text-gray-500">Sé el primero en dejar un comentario.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {comments.map((comment, index) => (
                <Reveal key={comment.id} delay={index * 0.1} variant="fade-up">
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                    <User size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 leading-tight">{comment.author_name}</h4>
                                    <span className="text-xs text-gray-400">
                                        {new Date(comment.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1.5 ${getBadgeColor(comment.type)}`}>
                                {getTypeIcon(comment.type)}
                                {getTypeLabel(comment.type)}
                            </span>
                        </div>
                        <p className="text-gray-700 leading-relaxed pl-[52px]">
                            {comment.content}
                        </p>
                    </div>
                </Reveal>
            ))}
        </div>
    );
};

export default CommentList;
