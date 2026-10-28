import React, { useRef, useState } from 'react';
import { useParams, Link, useRouter } from '../components/Router';
import { courses } from '../data';
import { SEO, buildCourseSchema } from '../components/SEO';
import { m } from 'framer-motion';
import { MotionProvider } from '../components/MotionProvider';
import { handleInternalLink } from '../components/sectionNav';
import { FOCO_ESCURO } from '../components/foco';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Award, 
  ArrowLeft, 
  MessageCircle, 
  CheckCircle, 
  ChevronRight, 
  BookOpen, 
  DollarSign,
  Star
} from 'lucide-react';

type Aba = 'info' | 'pensum' | 'outcomes';
const ABAS: { id: Aba; rotulo: string }[] = [
  { id: 'info', rotulo: 'Información y Beneficios' },
  { id: 'pensum', rotulo: 'Contenido Académico (Pensum)' },
  { id: 'outcomes', rotulo: '¿Qué vas a Lograr?' },
];

export const CourseDetail: React.FC = () => {
  const { slug } = useParams('/cursos/:slug');
  const { path, navigate } = useRouter();
  const course = courses.find(c => c.slug === slug);
  const [activeTab, setActiveTab] = useState<Aba>('info');
  const abasRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Abas no padrão WAI-ARIA: setas/Home/End movem o foco e ativam a aba; só a aba ativa
  // fica na ordem do Tab. No celular a barra rola na horizontal e a aba focada entra na tela.
  const selecionarAba = (indice: number, focar: boolean) => {
    const total = ABAS.length;
    const i = (indice + total) % total;
    setActiveTab(ABAS[i].id);
    const botao = abasRef.current[i];
    if (focar) botao?.focus();
    botao?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };
  const aoTeclarAba = (e: React.KeyboardEvent<HTMLButtonElement>, indice: number) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); selecionarAba(indice + 1, true); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); selecionarAba(indice - 1, true); }
    else if (e.key === 'Home') { e.preventDefault(); selecionarAba(0, true); }
    else if (e.key === 'End') { e.preventDefault(); selecionarAba(ABAS.length - 1, true); }
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-[#121316] flex flex-col items-center justify-center text-center px-4 py-20">
        <h1 className="text-4xl font-bold text-white mb-4">Curso No Encontrado</h1>
        <p className="text-gray-400 mb-8 max-w-md">Lo sentimos, el curso que estás buscando no existe o ha sido modificado.</p>
        <Link 
          to="/" 
          className={`px-6 py-3 rounded-full bg-[#800020] text-white hover:bg-[#a00028] transition-colors font-semibold ${FOCO_ESCURO}`}
        >
          Volver al Inicio
        </Link>
      </div>
    );
  }

  // Pre-configured WhatsApp redirection link
  const encodedText = encodeURIComponent(`Hola! Estoy interesado en el ${course.title}. Me gustaría recibir detalles sobre fechas de inicio, horarios y modalidades de inscripción.`);
  const whatsappUrl = `https://wa.me/584121110878?text=${encodedText}`;

  // Build Course schema for SEO
  const courseSchema = buildCourseSchema({
    title: course.title,
    description: course.seoDescription || course.description,
    slug: course.slug,
    price: course.price,
    duration: course.duration
  });

  return (
    <MotionProvider>
      <SEO 
        title={`Curso de ${course.title}`}
        description={course.seoDescription || course.description}
        keywords={course.seoKeywords}
        schemaJson={courseSchema}
      />

      {/* md:pt-36: a partir de 768 px o header no topo mede 128 px e cobria o "Volver a Cursos".
          overflow-x-clip: os brilhos de 384 px vazavam da tela de 360 px (clip não quebra o sticky). */}
      <div className="bg-[#121316] min-h-screen pt-24 md:pt-36 pb-20 text-white relative overflow-x-clip">
        {/* Background glow effects */}
        <div aria-hidden="true" className="absolute top-20 right-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-20 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumbs & Back */}
          <div className="mb-8">
            {/* Volta para a lista de cursos da home (antes ia para o topo da home). */}
            <a
              href="/#courses"
              onClick={(e) => handleInternalLink(e, '/#courses', path, navigate)}
              className={`inline-flex items-center gap-2 py-3 -my-3 text-gray-400 hover:text-[#D4AF37] transition-colors font-medium text-sm rounded-sm ${FOCO_ESCURO}`}
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver a Cursos</span>
            </a>
          </div>

          {/* Grid Layout: Main info (left) & Floating conversion card (right) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Column: Academic & Course details */}
            <div className="lg:col-span-2 space-y-10">
              
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/30 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
                  Programa Académico Certificado
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                  Curso de <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF] to-[#D4AF37]">{course.title}</span>
                </h1>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {course.description}
                </p>

                {/* Course fast facts grid */}
                {/* Rótulos em text-gray-400 (já usado no site): o gray-500 a 12 px tinha contraste ~3,6:1. */}
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-lg">
                  <div className="flex flex-col">
                    <dt className="text-gray-400 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" /> Duración
                    </dt>
                    <dd className="font-bold text-white text-sm sm:text-base">{course.duration || '8 Semanas'}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-gray-400 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" /> Modalidad
                    </dt>
                    <dd className="font-bold text-white text-sm sm:text-base">{course.modality || 'Presencial'}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-gray-400 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" /> Horas
                    </dt>
                    <dd className="font-bold text-white text-sm sm:text-base">{course.hours || '32 Horas'}</dd>
                  </div>
                  <div className="flex flex-col">
                    <dt className="text-gray-400 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <Award className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" /> Certificación
                    </dt>
                    <dd className="font-bold text-[#D4AF37] text-xs sm:text-sm">{course.certificateType || 'Avalado'}</dd>
                  </div>
                </dl>
              </div>

              {/* Navigation Tabs */}
              {/* A aba ativa tem sublinhado (não só cor) e aria-selected. */}
              <div role="tablist" aria-label="Información del curso" className="border-b border-white/10 flex gap-6 text-sm md:text-base font-semibold overflow-x-auto pb-px">
                {ABAS.map((aba, indice) => {
                  const ativa = activeTab === aba.id;
                  return (
                    <button
                      key={aba.id}
                      ref={(el) => { abasRef.current[indice] = el; }}
                      type="button"
                      role="tab"
                      id={`aba-${aba.id}`}
                      aria-selected={ativa}
                      aria-controls={`painel-${aba.id}`}
                      tabIndex={ativa ? 0 : -1}
                      onClick={() => selecionarAba(indice, false)}
                      onKeyDown={(e) => aoTeclarAba(e, indice)}
                      className={`pb-4 border-b-2 transition-all shrink-0 rounded-t-sm focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#D4AF37] ${ativa ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-gray-400 hover:text-white'}`}
                    >
                      {aba.rotulo}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Rendering */}
              <div className="py-2" role="tabpanel" id={`painel-${activeTab}`} aria-labelledby={`aba-${activeTab}`} tabIndex={0}>
                
                {activeTab === 'info' && (
                  <m.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                        <BookOpen className="w-6 h-6 text-[#D4AF37]" aria-hidden="true" /> ¿De qué se trata el curso?
                      </h2>
                      <p className="text-gray-400 leading-relaxed">
                        Este programa está cuidadosamente estructurado para brindar herramientas de aplicación inmediata. Creemos que la comunicación efectiva se aprende haciendo, por lo que el plan de estudio combina teoría indispensable con prácticas intensivas.
                      </p>
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold text-white mb-4">Beneficios de Estudiar en la Academia</h2>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.benefits?.map((benefit, i) => (
                          <li key={i} className="flex gap-3 bg-[#1C1D21]/40 p-4 rounded-xl border border-white/5">
                            <CheckCircle className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                            <span className="text-gray-300 text-sm leading-relaxed">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {course.observations && course.observations.length > 0 && (
                      <div className="bg-[#800020]/15 p-6 rounded-2xl border border-[#800020]/25">
                        <h3 className="font-bold text-white mb-2">Observaciones importantes:</h3>
                        <ul className="space-y-2 text-sm text-gray-300">
                          {course.observations.map((obs, i) => (
                            <li key={i} className="flex gap-2">
                              <span aria-hidden="true" className="text-[#D4AF37] font-bold">•</span>
                              <span>{obs}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </m.div>
                )}

                {activeTab === 'pensum' && (
                  <m.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-2">Estructura del Plan de Estudios</h2>
                      <p className="text-gray-400 text-sm mb-6">Detalle temático semana a semana de nuestras horas teóricas y prácticas en cabina.</p>
                      
                      <ol className="space-y-3">
                        {course.pensum?.map((item, i) => (
                          <li key={i} className="flex items-center gap-4 bg-[#1C1D21]/60 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                            <div aria-hidden="true" className="bg-[#D4AF37]/10 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[#D4AF37] text-sm shrink-0">
                              {i + 1}
                            </div>
                            <span className="text-gray-200 text-sm md:text-base font-semibold">{item}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </m.div>
                )}

                {activeTab === 'outcomes' && (
                  <m.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-4">Resultados Académicos Garantizados</h2>
                      <p className="text-gray-400 mb-6">Al graduarte de este diplomado formativo, habrás adquirido destrezas técnicas concretas que marcan la diferencia en el mercado laboral:</p>
                      
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.learningOutcomes?.map((outcome, i) => (
                          <li key={i} className="flex gap-3 bg-[#1C1D21]/40 p-5 rounded-2xl border border-white/5">
                            <div aria-hidden="true" className="bg-[#D4AF37]/20 w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                              <ChevronRight className="w-5 h-5 text-[#D4AF37]" />
                            </div>
                            <span className="text-gray-300 text-sm md:text-base leading-relaxed">{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </m.div>
                )}

              </div>

            </div>

            {/* Right Column: Dynamic Conversion Card */}
            <aside aria-label="Inscripción">
              <div className="bg-[#1C1D21]/95 backdrop-blur-md p-8 rounded-3xl border border-[#D4AF37]/20 shadow-2xl sticky top-28 space-y-6">
                
                {/* Course Header inside card */}
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{course.title}</h2>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-[#D4AF37]">
                      <Star className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span className="ml-1 text-sm font-bold text-white"><span className="sr-only">Valoración: </span>{course.rating || '5.0'}</span>
                    </div>
                    <span className="text-gray-400 text-xs">({course.students}+ graduados)</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  {/* flex-wrap: em 360 px "Inversión Total:" + preço não cabiam na mesma linha. */}
                  <div className="flex flex-wrap items-baseline gap-x-2 mb-2">
                    <span className="text-gray-400 text-sm">Inversión Total:</span>
                    <span className="text-4xl font-extrabold text-white">${course.price} USD</span>
                  </div>
                  <p className="text-gray-400 text-xs">Aceptamos transferencias nacionales, divisas en efectivo, Pago Móvil, Binance Pay y Zelle.</p>
                </div>

                {course.isPromo && (
                  <div className="bg-[#800020]/20 border border-[#800020]/45 p-4 rounded-xl text-center">
                    <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider">¡Descuento de Temporada Activo!</p>
                    <p className="text-gray-300 text-xs mt-1">Pregunta por nuestro plan especial de cuotas semanales de pago sin intereses.</p>
                  </div>
                )}

                <div className="space-y-4 pt-2">
                  <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`w-full py-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#121316] flex items-center justify-center gap-2 font-bold transition-all shadow-lg hover:shadow-[#25D366]/20 shadow-none uppercase text-sm tracking-wider ${FOCO_ESCURO}`}
                  >
                    <MessageCircle className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                    <span>Inscribirme por WhatsApp</span>
                  </a>
                  <p className="text-center text-gray-400 text-xs">Atención al instante y soporte personalizado por asesores académicos de Venezuela.</p>
                </div>

                {/* Additional trust cues */}
                <ul className="border-t border-white/5 pt-6 space-y-3">
                  <li className="flex items-center gap-3 text-gray-400 text-xs">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Clases 100% prácticas</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-400 text-xs">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Garantía de aprendizaje real</span>
                  </li>
                </ul>

              </div>
            </aside>

          </div>

        </div>
      </div>
    </MotionProvider>
  );
};
