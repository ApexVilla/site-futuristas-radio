import React from 'react';
import { GraduationCap } from 'lucide-react';
import { Reveal } from './Reveal';
import { TextReveal } from './TextReveal';
import GraduateCard from './GraduateCard';
import { graduatePhotos } from '../data';

// Galeria de fotos reais de entrega de certificados, sem nomes (decisão do dono, 28/10/2026).
// Os nomes, cursos, anos e frases de antes não correspondiam às pessoas das fotos; por isso
// também saiu o filtro por curso. Para trocar ou acrescentar fotos, edite graduatePhotos em data.ts.
// Linha centrada: 2 por linha no celular, 3 a partir de 768 px e as 5 numa linha a partir de 1024 px.
const LARGURA_ITEM = 'w-[calc(50%-0.5rem)] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-6rem)/5)]';

const Graduates: React.FC = () => (
    <section id="graduados" aria-labelledby="graduados-titulo" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <Reveal variant="zoom-in">
                    <div aria-hidden="true" className="inline-flex items-center justify-center p-3 bg-red-50 text-vinotinto rounded-full mb-4">
                        <GraduationCap size={24} />
                    </div>
                    {/* Um único h2 (antes eram dois: "Nuestros" e "Graduados"). */}
                    <h2 id="graduados-titulo" className="flex flex-col items-center gap-2 mb-4">
                        <TextReveal
                            as="span"
                            text="Nuestros"
                            className="font-serif text-4xl md:text-5xl font-bold text-gray-900"
                        />
                        <TextReveal
                            as="span"
                            text="Graduados"
                            className="font-serif text-4xl md:text-5xl font-bold text-vinotinto"
                            delay={0.4}
                        />
                    </h2>
                    <p className="text-lg text-gray-600">
                        Momentos reales de entrega de certificados en Futuristas de la Radio.
                    </p>
                </Reveal>
            </div>

            <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
                {graduatePhotos.map((foto, idx) => (
                    <li key={foto.id} className={LARGURA_ITEM}>
                        <Reveal delay={idx * 0.1} variant="fade-up" className="h-full">
                            <GraduateCard foto={foto} />
                        </Reveal>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);

export default Graduates;
