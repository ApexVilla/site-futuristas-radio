import React, { useState } from 'react';
import { useParams, Link } from '../components/Router';
import { courses } from '../data';
import { SEO, buildCourseSchema } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NotFound } from './NotFound';
import { postsForCourse } from '../lib/related';
import { formatDateEs } from '../lib/format';
import { whatsappLink } from '../lib/site';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Award, 
  MessageCircle, 
  CheckCircle, 
  ChevronRight, 
  BookOpen, 
  Star
} from 'lucide-react';

export const CourseDetail: React.FC = () => {
  const { slug } = useParams('/cursos/:slug');
  const course = courses.find(c => c.slug === slug);
  const [activeTab, setActiveTab] = useState<'info' | 'pensum' | 'outcomes'>('info');

  if (!course) {
    return <NotFound />;
  }

  // Pre-configured WhatsApp redirection link
  const encodedText = encodeURIComponent(`Hola! Estoy interesado en el ${course.title}. Me gustaría recibir detalles sobre fechas de inicio, horarios y modalidades de inscripción.`);
  const whatsappUrl = `https://wa.me/584121110878?text=${encodedText}`;

  // Fechas e horarios não estão publicados: o CTA pede ao WhatsApp, com o curso na mensagem.
  const datesUrl = whatsappLink(`Hola! Quisiera consultar las próximas fechas de inicio y los horarios del Curso de ${course.title}.`);

  // Build Course schema for SEO
  const courseSchema = buildCourseSchema({
    title: course.title,
    description: course.description,
    slug: course.slug,
    price: course.price,
    duration: course.duration,
    hours: course.hours,
    modality: course.modality,
    image: course.image,
    pensum: course.pensum,
    learningOutcomes: course.learningOutcomes,
  });

  const breadcrumbs = [
    { name: 'Inicio', path: '/' },
    { name: 'Cursos', path: '/#courses' },
    { name: course.title },
  ];

  const relatedPosts = postsForCourse(course);

  const tabs: { id: 'info' | 'pensum' | 'outcomes'; label: string; className: string; content: React.ReactNode }[] = [
    {
      id: 'info',
      label: 'Información y Beneficios',
      className: 'space-y-8',
      content: (
        <>
          <div>
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-[#D4AF37]" /> ¿De qué se trata el curso?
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
                  <CheckCircle className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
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
                    <span className="text-[#D4AF37] font-bold">•</span>
                    <span>{obs}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      ),
    },
    {
      id: 'pensum',
      label: 'Contenido Académico (Pensum)',
      className: 'space-y-6',
      content: (
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Estructura del Plan de Estudios</h2>
          <p className="text-gray-400 text-sm mb-6">Detalle temático semana a semana de nuestras horas teóricas y prácticas en cabina.</p>

          <ol className="space-y-3">
            {course.pensum?.map((item, i) => (
              <li key={i} className="flex items-center gap-4 bg-[#1C1D21]/60 p-4 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                <div className="bg-[#D4AF37]/10 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[#D4AF37] text-sm shrink-0">
                  {i + 1}
                </div>
                <span className="text-gray-200 text-sm md:text-base font-semibold">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      ),
    },
    {
      id: 'outcomes',
      label: '¿Qué vas a Lograr?',
      className: 'space-y-6',
      content: (
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Resultados Académicos Garantizados</h2>
          <p className="text-gray-400 mb-6">Al graduarte de este diplomado formativo, habrás adquirido destrezas técnicas concretas que marcan la diferencia en el mercado laboral:</p>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {course.learningOutcomes?.map((outcome, i) => (
              <li key={i} className="flex gap-3 bg-[#1C1D21]/40 p-5 rounded-2xl border border-white/5">
                <div className="bg-[#D4AF37]/20 w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                  <ChevronRight className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <span className="text-gray-300 text-sm md:text-base leading-relaxed">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
  ];

  return (
    <>
      <SEO
        title={course.seoTitle || `Curso de ${course.title}`}
        description={course.seoDescription || course.description}
        schemaJson={courseSchema}
        breadcrumbs={breadcrumbs}
      />

      <div className="bg-[#121316] min-h-screen pt-24 md:pt-36 pb-20 text-white relative">
        {/* Background glow effects */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbs} />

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
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-2xl border border-white/5 shadow-lg">
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" /> Duración
                    </span>
                    <span className="font-bold text-white text-sm sm:text-base">{course.duration || '8 Semanas'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> Modalidad
                    </span>
                    <span className="font-bold text-white text-sm sm:text-base">{course.modality || 'Presencial'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> Horas
                    </span>
                    <span className="font-bold text-white text-sm sm:text-base">{course.hours || '32 Horas'}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                      <Award className="w-3.5 h-3.5 text-[#D4AF37]" /> Certificación
                    </span>
                    <span className="font-bold text-[#D4AF37] text-xs sm:text-sm">{course.certificateType || 'Avalado'}</span>
                  </div>
                </div>
              </div>

              {/* Navigation Tabs */}
              <div role="tablist" aria-label="Información del curso" className="border-b border-white/10 flex gap-6 text-sm md:text-base font-semibold overflow-x-auto pb-px">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-controls={`panel-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 border-b-2 transition-all shrink-0 ${activeTab === tab.id ? 'border-[#D4AF37] text-[#D4AF37]' : 'border-transparent text-gray-400 hover:text-white'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab Content Rendering: as três abas ficam no HTML (buscadores leem o pensum
                  e os resultados); só a ativa aparece e anima ao trocar. */}
              <div className="py-2">
                {tabs.map(tab => activeTab === tab.id ? (
                  <motion.div
                    key={tab.id}
                    id={`panel-${tab.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${tab.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={tab.className}
                  >
                    {tab.content}
                  </motion.div>
                ) : (
                  <div
                    key={tab.id}
                    id={`panel-${tab.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${tab.id}`}
                    hidden
                    className={tab.className}
                  >
                    {tab.content}
                  </div>
                ))}
              </div>

              {/* Related blog articles (internal links blog ↔ cursos) */}
              {relatedPosts.length > 0 && (
                <div className="bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-3xl border border-white/5 space-y-6 shadow-xl">
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-[#D4AF37]" />
                    <span>Artículos Relacionados del Blog</span>
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedPosts.map(p => (
                      <Link
                        key={p.id}
                        to={`/blog/${p.slug}`}
                        className="block group border-b border-white/5 pb-4 last:border-0 last:pb-0 md:border-0 md:pb-0"
                      >
                        <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider block mb-1">
                          {p.category}
                        </span>
                        <span className="block text-white font-bold text-sm group-hover:text-[#D4AF37] transition-colors duration-200 line-clamp-2 leading-snug">
                          {p.title}
                        </span>
                        <span className="flex items-center gap-2 text-[10px] text-gray-500 mt-2">
                          <time dateTime={p.date}>{formatDateEs(p.date)}</time>
                          <span>•</span>
                          <span>{p.readTime}</span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Dynamic Conversion Card */}
            <div>
              <div className="bg-[#1C1D21]/95 backdrop-blur-md p-8 rounded-3xl border border-[#D4AF37]/20 shadow-2xl sticky top-28 space-y-6">
                
                {/* Course Header inside card */}
                <div>
                  <p className="text-2xl font-bold text-white mb-2">{course.title}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center text-[#D4AF37]">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="ml-1 text-sm font-bold text-white">{course.rating || '5.0'}</span>
                    </div>
                    <span className="text-gray-500 text-xs">({course.students}+ graduados)</span>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-gray-400 text-sm">Inversión Total:</span>
                    <span className="text-4xl font-extrabold text-white">${course.price} USD</span>
                  </div>
                  <p className="text-gray-500 text-xs">Aceptamos transferencias nacionales, divisas en efectivo, Pago Móvil, Binance Pay y Zelle.</p>
                </div>

                {/* Fechas e horarios não publicados: estado claro + WhatsApp com o curso na mensagem */}
                <div className="bg-[#121316]/60 p-4 rounded-xl border border-white/5">
                  <span className="text-gray-500 text-xs uppercase font-semibold flex items-center gap-1 mb-1">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" /> Próximo inicio
                  </span>
                  <a
                    href={datesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#D4AF37] text-sm hover:underline"
                  >
                    Consultar próximas fechas
                  </a>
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
                    className="w-full py-4 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center gap-2 font-bold transition-all shadow-lg hover:shadow-[#25D366]/20 shadow-none uppercase text-sm tracking-wider"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Inscribirme por WhatsApp</span>
                  </a>
                  <p className="text-center text-gray-500 text-xs">Atención al instante y soporte personalizado por asesores académicos de Venezuela.</p>
                </div>

                {/* Additional trust cues */}
                <div className="border-t border-white/5 pt-6 space-y-3">
                  <div className="flex items-center gap-3 text-gray-400 text-xs">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                    <span>Clases 100% prácticas</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-xs">
                    <CheckCircle className="w-4 h-4 text-[#D4AF37]" />
                    <span>Garantía de aprendizaje real</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
};
