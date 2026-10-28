import React from 'react';
import { SEO } from '../components/SEO';
import { MotionProvider } from '../components/MotionProvider';
import Hero from '../components/Hero';
import About from '../components/About';
import Audience from '../components/Audience';
import { Benefits } from '../components/Benefits';
import Courses from '../components/Courses';
import Graduates from '../components/Graduates';
import Director from '../components/Director';
import { Testimonials } from '../components/Testimonials';
import CommentsSection from '../components/CommentsSection';

export const Homepage: React.FC = () => {
  // Homepage SEO optimizations
  const pageTitle = 'Academia de Locución, Oratoria y Podcast en Venezuela';
  const pageDescription = 'Fórmate profesionalmente en la Escuela de Locución y Oratoria más prestigiosa de Venezuela. Clases presenciales y online en Caracas, Valencia y más.';
  const pageKeywords = 'Curso de locución en Venezuela, Academia de locución en Venezuela, Curso de locución profesional, Escuela de locución, Curso de radio y locución, Formación para locutores, Curso de oratoria, Hablar en público, Curso de podcast, Comunicación efectiva';

  // FAQ Schema definitions for SEO rich snippets
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': [
      {
        '@type': 'Question',
        'name': '¿Los cursos de locución otorgan certificación formal?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Sí, todos nuestros programas de Locución Profesional otorgan una certificación académica avalada y con validez curricular internacional, bajo la instrucción de profesores certificados de la UCV y LUZ.'
        }
      },
      {
        '@type': 'Question',
        'name': '¿Dónde se dictan las clases de forma presencial?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Contamos con cabinas de grabación equipadas y sedes de capacitación presencial en Caracas, Valencia, Maracay, Barquisimeto y Maracaibo, además de la modalidad interactiva online.'
        }
      },
      {
        '@type': 'Question',
        'name': '¿Cómo me puedo inscribir en los cursos de Futuristas de la Radio?',
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': 'Puedes inscribirte de forma rápida y directa contactando a nuestro equipo académico a través del botón oficial de WhatsApp en el sitio web (+58-412-111-08-78) para recibir los pasos de pago y registro.'
        }
      }
    ]
  };

  return (
    <MotionProvider>
      <SEO 
        title={pageTitle} 
        description={pageDescription} 
        keywords={pageKeywords}
        schemaJson={faqSchema}
      />
      
      {/* Sections sequence in perfect harmony */}
      <Hero />
      <About />
      <Audience />
      <Benefits />
      <Courses />
      <Graduates />
      <Director />
      <Testimonials />
      
      {/* Interactive comments section */}
      <section className="py-20 bg-[#121316]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Preguntas, Sugerencias y Comentarios</h2>
            <p className="text-gray-400">¿Tienes dudas sobre las fechas de inscripción o el temario? Déjanos tu mensaje en tiempo real y te responderemos al instante.</p>
          </div>
          <CommentsSection />
        </div>
      </section>
    </MotionProvider>
  );
};
