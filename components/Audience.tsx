import React from 'react';
import { User, Users, GraduationCap, Globe2 } from 'lucide-react';
import { Reveal } from './Reveal';

const Audience: React.FC = () => {
  const targets = [
    { label: 'Jóvenes', icon: <User size={40} /> },
    { label: 'Adultos', icon: <Users size={40} /> },
    { label: 'Profesionales', icon: <GraduationCap size={40} /> },
    { label: 'Público en General', icon: <Globe2 size={40} /> },
  ];

  return (
    <section className="py-20 bg-vinotinto-900 text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-red-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal variant="zoom-in">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Para quien es nuestra academia?</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              La Comunicación y el aprender no tienen límites de edad, ni Profesión . Si quieres aprender y mejorar tú voz .
              !Está es la academia adecuada..!
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {targets.map((target, index) => (
            <Reveal key={index} delay={0.2 * index} variant="zoom-in">
              <div className="flex flex-col items-center group">
                <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-red-brand transition-all duration-300">
                  <div className="text-gray-200 group-hover:text-white">
                    {target.icon}
                  </div>
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-red-300 transition-colors">{target.label}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Audience;