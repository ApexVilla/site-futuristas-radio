import React from 'react';
import { SEO, buildFAQSchema } from '../components/SEO';
import Hero from '../components/Hero';
import About from '../components/About';
import Audience from '../components/Audience';
import { Benefits } from '../components/Benefits';
import Courses from '../components/Courses';
import Graduates from '../components/Graduates';
import Director from '../components/Director';
import { Testimonials } from '../components/Testimonials';
import CommentsSection from '../components/CommentsSection';
import { courses } from '../data';
import { homeFaqs } from '../lib/faq';
import { SITE_NAME, SITE_URL } from '../lib/site';
import { courseName } from '../lib/courses';

// Palavra-chave principal: "academia de locución online" para Venezuela e
// Latinoamérica (instituição; aulas 100% online desde 29/10/2026). Os cursos
// disputam "curso de … online" e o blog as perguntas informativas, sem canibalizar.
const pageTitle = 'Academia de Locución Online en Venezuela';
const pageDescription =
  'Academia de locución online: cursos de locución, oratoria, producción para radio, periodismo y podcast, 100% online para Venezuela y Latinoamérica.';

const coursesListSchema = {
  '@type': 'ItemList',
  '@id': `${SITE_URL}/#cursos`,
  name: `Cursos de ${SITE_NAME}`,
  itemListElement: courses.map((course, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: courseName(course),
    url: `${SITE_URL}/cursos/${course.slug}`,
  })),
};

export const Homepage: React.FC = () => {
  return (
    <>
      <SEO
        title={pageTitle}
        description={pageDescription}
        schemaJson={[coursesListSchema, buildFAQSchema(homeFaqs)]}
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
            <p className="text-gray-400">¿Tienes dudas sobre las fechas de inscripción o el temario? Escríbenos desde este formulario y te responderemos por WhatsApp.</p>
          </div>
          {/* Inclui "Preguntas Frecuentes" (lib/faq.ts), a mesma lista do FAQPage acima. */}
          <CommentsSection />
        </div>
      </section>
    </>
  );
};
