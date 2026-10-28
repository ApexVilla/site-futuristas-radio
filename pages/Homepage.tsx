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
import { FAQ } from '../components/FAQ';
import { ClientOnly } from '../components/ClientOnly';
import { courses } from '../data';
import { homeFaqs } from '../lib/faq';
import { SITE_NAME, SITE_URL } from '../lib/site';

// Palavra-chave principal: "academia de locución en Caracas" (instituição).
// Os cursos disputam "curso de …" e o blog as perguntas informativas, sem canibalizar.
const pageTitle = 'Academia de Locución en Caracas';
const pageDescription =
  'Academia de locución en Caracas: cursos de locución, oratoria, radio y podcast, presenciales y online, con prácticas en cabina. Inscríbete por WhatsApp.';

const coursesListSchema = {
  '@type': 'ItemList',
  '@id': `${SITE_URL}/#cursos`,
  name: `Cursos de ${SITE_NAME}`,
  itemListElement: courses.map((course, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: `Curso de ${course.title}`,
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
      <FAQ items={homeFaqs} />

      {/* Interactive comments section */}
      <section className="py-20 bg-[#121316]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Preguntas, Sugerencias y Comentarios</h2>
            <p className="text-gray-400">¿Tienes dudas sobre las fechas de inscripción o el temario? Déjanos tu mensaje en tiempo real y te responderemos al instante.</p>
          </div>
          {/* Demo só no navegador: as datas dos comentários dependem da hora e do idioma do visitante. */}
          <ClientOnly>
            <CommentsSection />
          </ClientOnly>
        </div>
      </section>
    </>
  );
};
