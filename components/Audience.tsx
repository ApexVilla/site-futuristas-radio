import React, { useState } from 'react';
import { User, Users, GraduationCap, Globe2 } from 'lucide-react';
import { Reveal } from './Reveal';

const targets = [
  {
    label: 'Jóvenes',
    sublabel: 'Desde los 14 años',
    icon: User,
    gradient: 'from-rose-500/30 via-red-600/20 to-transparent',
    glow: 'rgba(220,38,38,0.45)',
    accent: '#f87171',
  },
  {
    label: 'Adultos',
    sublabel: 'Sin límite de edad',
    icon: Users,
    gradient: 'from-amber-500/30 via-orange-600/20 to-transparent',
    glow: 'rgba(245,158,11,0.45)',
    accent: '#fbbf24',
  },
  {
    label: 'Profesionales',
    sublabel: 'Eleva tu carrera',
    icon: GraduationCap,
    gradient: 'from-violet-500/30 via-purple-600/20 to-transparent',
    glow: 'rgba(139,92,246,0.45)',
    accent: '#a78bfa',
  },
  {
    label: 'Público en General',
    sublabel: 'Todos son bienvenidos',
    icon: Globe2,
    gradient: 'from-sky-500/30 via-blue-600/20 to-transparent',
    glow: 'rgba(14,165,233,0.45)',
    accent: '#38bdf8',
  },
];

const AudienceCard: React.FC<{ target: typeof targets[0]; index: number }> = ({ target, index }) => {
  const [hovered, setHovered] = useState(false);
  const Icon = target.icon;

  return (
    <Reveal delay={0.15 * index} variant="zoom-in">
      {/* Cartão informativo (não é clicável): sem cursor de link. */}
      <div
        className="group relative flex flex-col items-center select-none"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Glow aura behind circle */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-28 rounded-full transition-all duration-500 blur-2xl pointer-events-none"
          style={{
            background: target.glow,
            opacity: hovered ? 0.85 : 0.2,
            transform: `translateX(-50%) scale(${hovered ? 1.25 : 0.85})`,
          }}
        />

        {/* Outer animated ring */}
        <div
          className="relative w-28 h-28 rounded-full mb-5"
          style={{
            padding: '2px',
            background: hovered
              ? `conic-gradient(from 180deg, ${target.accent}, transparent 60%, ${target.accent})`
              : 'transparent',
            boxShadow: hovered ? `0 0 24px 4px ${target.glow}` : 'none',
            transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
          }}
        >
          {/* Inner card circle */}
          <div
            className={`w-full h-full rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-500`}
            style={{
              background: hovered
                ? `radial-gradient(circle at 40% 30%, ${target.glow}, #1a0a0c 80%)`
                : 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(12px)',
              border: `1px solid rgba(255,255,255,${hovered ? 0.25 : 0.1})`,
            }}
          >
            {/* Radial gradient overlay inside */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${target.gradient} transition-opacity duration-500`}
              style={{ opacity: hovered ? 1 : 0 }}
            />

            <Icon
              aria-hidden="true"
              size={38}
              strokeWidth={1.4}
              className="relative z-10 transition-all duration-500"
              style={{
                color: hovered ? target.accent : 'rgba(255,255,255,0.65)',
                filter: hovered ? `drop-shadow(0 0 8px ${target.accent})` : 'none',
                transform: hovered ? 'scale(1.15)' : 'scale(1)',
              }}
            />
          </div>
        </div>

        {/* Label */}
        <h3
          className="font-bold text-base tracking-wide transition-colors duration-300 text-center"
          style={{ color: hovered ? target.accent : 'white' }}
        >
          {target.label}
        </h3>

        {/* Sublabel – destaca no hover. Antes ficava em branco 40% com opacidade 0,5 (contraste ~1,7:1,
            ilegível e sem hover no celular); agora é legível sempre e o hover só a aproxima. */}
        <p
          className="text-xs tracking-widest uppercase mt-1 transition-transform duration-300 text-center"
          style={{
            color: 'rgba(255,255,255,0.7)',
            transform: hovered ? 'translateY(0)' : 'translateY(4px)',
          }}
        >
          {target.sublabel}
        </p>

        {/* Underline accent */}
        <div
          className="mt-3 h-[2px] rounded-full transition-all duration-400"
          style={{
            width: hovered ? '48px' : '0px',
            background: target.accent,
            boxShadow: `0 0 8px ${target.glow}`,
          }}
        />
      </div>
    </Reveal>
  );
};

const Audience: React.FC = () => {
  return (
    <section id="publico" aria-labelledby="publico-titulo" className="py-24 bg-vinotinto-900 text-white relative overflow-hidden">
      {/* Atmospheric BG blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-700 rounded-full mix-blend-multiply filter blur-[120px] opacity-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[120px] opacity-10 translate-x-1/2 translate-y-1/2 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(114,47,55,0.15)_0%,transparent_70%)] pointer-events-none" />

      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal variant="zoom-in">
          <div className="text-center mb-16">
            <span className="inline-block text-[10px] uppercase tracking-[0.35em] font-bold text-red-400 mb-4">
              ¿Para quién?
            </span>
            <h2 id="publico-titulo" className="font-serif text-3xl md:text-4xl font-bold mb-5 leading-tight">
              Para quien es nuestra academia
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
              La comunicación y el aprender no tienen límites de edad, ni profesión.
              Si quieres mejorar tu voz, <em className="text-white/70">esta es tu academia</em>.
            </p>
            <div className="mt-6 flex justify-center">
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-red-500 to-transparent" />
            </div>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {targets.map((target, index) => (
            <li key={target.label}>
              <AudienceCard target={target} index={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Audience;