import React from 'react';
import CommentForm from './CommentForm';
import CommentList, { FaqItem } from './CommentList';
import { Users } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import { WHATSAPP_DISPLAY } from './legalInfo';

// Respuestas con información que el propio sitio ya publica (pie de página y
// fichas de curso). El sitio no muestra mensajes de visitantes: el formulario
// solo abre WhatsApp.
const faqs: FaqItem[] = [
    {
        id: 'inscripciones',
        topic: 'Inscripciones',
        tone: 'orange',
        question: '¿Cuándo abren las inscripciones?',
        answer: `Las fechas de inicio, los horarios y los cupos de cada curso se confirman por WhatsApp (${WHATSAPP_DISPLAY}). Escríbenos con el curso que te interesa y te enviaremos la información vigente.`,
    },
    {
        id: 'sedes',
        topic: 'Sedes',
        tone: 'blue',
        question: '¿Dónde se dictan las clases?',
        answer: 'Según el curso, de forma presencial u online. La sede central está en La Campiña, Caracas, y hay sedes académicas en Valencia, Maracay, Barquisimeto y Maracaibo. Confirma la disponibilidad en tu ciudad por WhatsApp.',
    },
    {
        id: 'pagos',
        topic: 'Pagos',
        tone: 'yellow',
        question: '¿Qué formas de pago aceptan?',
        answer: 'Transferencias nacionales, divisas en efectivo, Pago Móvil, Binance Pay y Zelle. Los precios publicados son referenciales: el monto final se confirma al inscribirte.',
    },
    {
        id: 'privacidad',
        topic: 'Privacidad',
        tone: 'blue',
        question: '¿Se publica en esta página lo que escribo?',
        answer: 'No. El formulario solo prepara tu mensaje para WhatsApp: no se guarda ni se publica en el sitio, y te respondemos de forma privada.',
    },
];

const CommentsSection: React.FC = () => {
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
                    {/* Center Form & List Area */}
                    <div className="lg:col-span-12 max-w-4xl mx-auto w-full space-y-12">
                        <Reveal variant="fade-up" delay={0.2}>
                            <div className="bg-white rounded-3xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden">
                                <div className="bg-gray-50 border-b border-gray-100 px-5 sm:px-8 py-4">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">Mensaje directo por WhatsApp</span>
                                </div>
                                <div className="p-3 sm:p-8">
                                    <CommentForm />
                                </div>
                            </div>
                        </Reveal>

                        <Reveal variant="fade-up" delay={0.4}>
                            <div className="pt-4">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="font-serif text-3xl font-bold text-gray-900 flex items-center gap-4">
                                        Preguntas Frecuentes
                                        <span className="bg-vinotinto text-white px-4 py-1 rounded-full text-sm font-sans font-bold shadow-lg shadow-vinotinto/20">
                                            {faqs.length}
                                        </span>
                                    </h3>
                                    <div className="h-px flex-grow mx-8 bg-gray-200 hidden sm:block"></div>
                                </div>
                                <div className="pt-4">
                                    <CommentList items={faqs} />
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
