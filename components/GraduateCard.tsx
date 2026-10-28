import React from 'react';
import { User, Quote } from 'lucide-react';
import { Graduate } from '../types';
import { courses } from '../data';
import { anoDe } from './fecha';
import { imageProps } from '../images';

interface GraduateCardProps {
    graduate: Graduate;
}

const GraduateCard: React.FC<GraduateCardProps> = ({ graduate }) => {
    const course = courses.find(c => c.id === graduate.courseId);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col md:flex-row">
            <div className="md:w-1/3 h-96 md:h-auto relative bg-gray-100 flex-shrink-0">
                {graduate.image ? (
                    <img
                        {...imageProps(graduate.image, '(min-width: 768px) 200px, 100vw')}
                        alt={graduate.imageAlt ?? graduate.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <User size={48} />
                    </div>
                )}
                <div className="absolute bottom-2 right-2 bg-vinotinto text-white text-xs px-2 py-1 rounded-full shadow-sm">
                    <span className="sr-only">Promoción </span>{anoDe(graduate.graduationDate)}
                </div>
            </div>
            <div className="p-6 md:w-2/3 flex flex-col justify-between">
                <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{graduate.name}</h3>
                    <p className="text-vinotinto text-sm font-medium mb-4">{course?.title || 'Curso Finalizado'}</p>

                    {graduate.comment && (
                        <div className="relative pl-6">
                            <Quote className="absolute top-0 left-0 text-gray-300 transform -scale-x-100" size={20} aria-hidden="true" />
                            <p className="text-gray-600 text-sm italic">{graduate.comment}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GraduateCard;
