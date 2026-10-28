import React from 'react';
import { GraduatePhoto } from '../types';
import { imageProps } from '../images';

// Tamanho exibido: 5 por linha a partir de 1024 px, 3 a partir de 768 px, 2 no celular.
const FOTO_SIZES = '(min-width: 1280px) 232px, (min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw';

interface GraduateCardProps {
    foto: GraduatePhoto;
}

// Foto real de entrega de certificado, sem nome, curso nem ano (decisão do dono, 28/10/2026).
// Mesmo cartão branco de antes. aspect-[5/6] + object-top: os rostos ficam no quadro e a faixa
// de legenda gravada no rodapé de uma das fotos fica de fora.
const GraduateCard: React.FC<GraduateCardProps> = ({ foto }) => (
    <figure className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow h-full">
        <div className="aspect-[5/6] bg-gray-100">
            <img
                {...imageProps(foto.image, FOTO_SIZES)}
                alt={foto.imageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
            />
        </div>
    </figure>
);

export default GraduateCard;
