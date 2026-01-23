import { Course, Graduate } from './types';

export const courses: Course[] = [
    { id: '1', title: 'Locución Profesional', description: 'Domina las técnicas vocales para radio, TV y medios digitales.', icon: 'Mic', image: '/course-locution.png', rating: 4.9, students: 1250 },
    { id: '2', title: 'Oratoria', description: 'Vence el miedo escénico y habla con seguridad ante cualquier público.', icon: 'Speech', image: '/course-oratory.png', rating: 4.8, students: 890 },
    { id: '3', title: 'Dicción', description: 'Mejora tu pronunciación y elimina vicios del lenguaje.', icon: 'BookA', image: '/course-diction.png', rating: 4.7, students: 650 },
    { id: '4', title: 'Comunicación Efectiva', description: 'Estrategias para transmitir mensajes claros, asertivos y persuasivos.', icon: 'UserCheck', image: '/course-communication.png', rating: 4.8, students: 720 },
    { id: '5', title: 'Producción de Radio', description: 'Aprende a crear, estructurar y dirigir programas de radio exitosos.', icon: 'Radio', image: '/course-production.png', rating: 4.9, students: 450 },
    { id: '6', title: 'Spot Publicitario', description: 'Técnicas de interpretación para comerciales de Radio y TV.', icon: 'Tv', image: '/course-spot.png', rating: 4.7, students: 340 },
    { id: '7', title: 'Podcast', description: 'Crea, produce y monetiza tu propio contenido en audio.', icon: 'Podcast', image: '/course-podcast.png', rating: 4.8, students: 1100 },
    { id: '8', title: 'Periodismo', description: 'Fundamentos para la investigación y presentación de noticias.', icon: 'Newspaper', image: '/course-journalism.png', rating: 4.6, students: 580 },
];

export const initialGraduates: Graduate[] = [
    {
        id: '1',
        name: 'Ana García',
        courseId: '1',
        graduationDate: '2025-12-15',
        comment: 'Gracias a este curso ahora trabajo en una de las mejores radios del país.',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60'
    },
    {
        id: '2',
        name: 'Carlos López',
        courseId: '2',
        graduationDate: '2025-11-20',
        comment: 'Perdí el miedo a hablar en público. ¡Totalmente recomendado!',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60'
    },
    {
        id: '3',
        name: 'Edgardo Cordero',
        courseId: '1',
        graduationDate: '2024-03-15',
        comment: 'Orgulloso de formar parte de la familia de Futuristas de la Radio.',
        image: '/graduado-edgardo.png'
    },
    {
        id: '4',
        name: 'Nuevo Graduado',
        courseId: '1',
        graduationDate: '2024-04-20',
        comment: 'Gracias por las herramientas brindadas.',
        image: '/graduado-nuevo.jpg'
    },
    {
        id: '5',
        name: 'Nueva Graduada',
        courseId: '1',
        graduationDate: '2024-04-20',
        comment: 'Una formación impecable y profesional.',
        image: '/graduado-mujer.jpg'
    }
];
