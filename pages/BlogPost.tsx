import React from 'react';
import { useParams, Link } from '../components/Router';
import { blogPosts } from '../data';
import { imageProps, fallbackTo } from '../images';
import { SEO } from '../components/SEO';
import { FOCO_ESCURO } from '../components/foco';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NotFound } from './NotFound';
import { courseForPost, relatedPostsForPost } from '../lib/related';
import { formatDateEs } from '../lib/format';
import { absoluteUrl, COURSE_MODALITY, DIRECTOR, DIRECTOR_ID, ORGANIZATION_ID, SITE_URL } from '../lib/site';
import { courseName } from '../lib/courses';
import { Calendar, User, Clock, BookOpen, MessageCircle } from 'lucide-react';

/** "**negrita**" e links internos "[texto](/ruta)" dentro de um parágrafo. */
const renderInline = (text: string): React.ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/[^)\s]*\))/g).filter(Boolean).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-[#D4AF37] font-bold">{part.slice(2, -2)}</strong>;
    }
    const link = /^\[([^\]]+)\]\((\/[^)\s]*)\)$/.exec(part);
    if (link) {
      return (
        <Link key={i} to={link[2]} className="text-[#D4AF37] font-bold underline decoration-[#D4AF37]/40 underline-offset-4 hover:decoration-[#D4AF37]">
          {link[1]}
        </Link>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });

export const BlogPost: React.FC = () => {
  const { slug } = useParams('/blog/:slug');
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return <NotFound />;
  }

  // Related articles (same theme first) and the course of this post's theme
  const recentPosts = relatedPostsForPost(post);
  const recommendedCourse = courseForPost(post);

  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const breadcrumbs = [
    { name: 'Inicio', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: post.title },
  ];

  // BlogPosting com autor e data visíveis na página (dateModified só com revisão real)
  const articleSchema = {
    '@type': 'BlogPosting',
    '@id': `${canonical}#article`,
    'headline': post.title,
    'description': post.description,
    'image': absoluteUrl(post.image),
    'datePublished': post.date,
    ...(post.dateModified ? { 'dateModified': post.dateModified } : {}),
    'inLanguage': 'es',
    'articleSection': post.category,
    'url': canonical,
    'author': {
      '@type': 'Person',
      '@id': DIRECTOR_ID,
      'name': DIRECTOR.name,
      'honorificPrefix': DIRECTOR.honorificPrefix,
      'url': `${SITE_URL}/#director`,
    },
    'publisher': { '@id': ORGANIZATION_ID },
    'isPartOf': { '@id': `${SITE_URL}/blog#blog` },
    'mainEntityOfPage': { '@id': `${canonical}#webpage` },
    'about': { '@id': `${SITE_URL}/cursos/${recommendedCourse.slug}#course` },
  };

  // Pre-configured WhatsApp redirection link
  const encodedText = encodeURIComponent(`Hola! Leí el artículo "${post.title}" en su blog y me gustaría recibir información sobre sus diplomados de locución y comunicación.`);
  const whatsappUrl = `https://wa.me/584121110878?text=${encodedText}`;

  // Parse markdown content to render basic headings, paragraphs and bullet points nicely
  const renderContent = (markdownText: string) => {
    return markdownText.split('\n\n').map((paragraph, index) => {
      const trimmed = paragraph.trim();
      
      // Check for headings
      if (trimmed.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl md:text-3xl font-bold text-white mt-10 mb-4 first:mt-0 font-sans tracking-wide">
            {trimmed.replace('## ', '')}
          </h2>
        );
      }
      
      // Check for bullet points
      if (trimmed.startsWith('* ')) {
        const items = trimmed.split('\n');
        return (
          <ul key={index} className="list-disc pl-6 space-y-3 my-6 text-gray-300 text-base md:text-lg leading-relaxed">
            {items.map((item, idx) => (
              <li key={idx}>
                {/* Check for bold inside list */}
                {renderInline(item.replace('* ', ''))}
              </li>
            ))}
          </ul>
        );
      }

      // Check for quotes
      if (trimmed.startsWith('> ')) {
        return (
          <blockquote key={index} className="border-l-4 border-[#D4AF37] bg-[#800020]/10 p-6 rounded-r-xl italic my-8 text-gray-200 text-lg leading-relaxed">
            {trimmed.replace('> ', '')}
          </blockquote>
        );
      }

      // Render standard paragraphs with support for bold formatting
      return (
        <p key={index} className="text-gray-300 text-base md:text-lg leading-relaxed mb-6 font-normal">
          {renderInline(trimmed)}
        </p>
      );
    });
  };

  return (
    <>
      <SEO
        title={post.seoTitle || post.title}
        description={post.seoDescription || post.description}
        type="article"
        article={{
          publishedTime: post.date,
          modifiedTime: post.dateModified,
          author: post.author,
          section: post.category,
        }}
        schemaJson={articleSchema}
        breadcrumbs={breadcrumbs}
      />

      {/* md:pt-36: o header no topo mede 128 px a partir de 768 px e cobria o "Volver al Blog".
          overflow-x-clip: os brilhos de 384 px vazavam da tela de 360 px. */}
      <div className="bg-[#121316] min-h-screen pt-24 md:pt-36 pb-20 text-white relative overflow-x-clip">
        {/* Glow graphics */}
        <div aria-hidden="true" className="absolute top-40 right-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-40 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left column: Article reader */}
            <article className="lg:col-span-8 space-y-8">
              
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/30 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
                  {post.category}
                </span>
                
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  {post.title}
                </h1>

                {/* Meta details bar */}
                {/* flex-wrap: no celular autor + data + leitura não cabiam numa linha. */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs md:text-sm text-gray-400 pb-6 border-b border-white/10">
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Por {post.author}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <time dateTime={post.date}>{formatDateEs(post.date)}</time>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </span>
                </div>
              </div>

              {/* Cover Image */}
              <div className="rounded-3xl overflow-hidden h-[300px] md:h-[450px] border border-white/5 shadow-2xl">
                <img
                  {...imageProps(post.image, '(min-width: 1024px) 800px, 100vw')}
                  alt={post.imageAlt ?? post.title}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                  onError={fallbackTo('/img/course-locution.webp')}
                />
              </div>

              {/* Parsed content with high-quality typography spacing */}
              <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-gray-300">
                {renderContent(post.content)}
              </div>

              {/* Social share & help box */}
              <div className="bg-[#1C1D21]/80 backdrop-blur-md p-8 rounded-3xl border border-[#D4AF37]/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl mt-12">
                <div className="space-y-2 text-center md:text-left">
                  <h2 className="text-xl font-bold text-white">¿Te ha gustado este contenido educacional?</h2>
                  <p className="text-sm text-gray-400">
                    Si quieres dar el salto profesional, inscríbete hoy y entrena tu voz con profesionales certificados.{' '}
                    Conoce el <Link to={`/cursos/${recommendedCourse.slug}`} className="text-[#D4AF37] font-semibold hover:underline">{courseName(recommendedCourse)}</Link>.
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#121316] font-bold transition-all text-sm uppercase tracking-wider flex items-center gap-2 shrink-0 shadow-lg ${FOCO_ESCURO}`}
                >
                  <MessageCircle className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                  <span>Consultar Cursos</span>
                </a>
              </div>

            </article>

            {/* Right column: Sidebar (recommendations & conversion banners) */}
            <aside className="lg:col-span-4 space-y-10">
              
              {/* Featured / Recommended Course conversion card */}
              <div className="bg-gradient-to-br from-[#800020]/90 to-[#121316] p-8 rounded-3xl border border-[#D4AF37]/35 shadow-2xl space-y-6">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#D4AF37] text-[#121316] uppercase tracking-wider">
                  Curso Relacionado
                </span>
                <h2 className="text-2xl font-bold text-white leading-tight">
                  {courseName(recommendedCourse)}
                </h2>
                <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                  Lleva tus habilidades al siguiente nivel con clases {COURSE_MODALITY}, desde cualquier ciudad de Venezuela o de Latinoamérica.
                </p>
                <div className="pt-2">
                  <Link
                    to={`/cursos/${recommendedCourse.slug}`}
                    className={`w-full py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#c49e27] text-[#121316] font-bold text-center block text-sm uppercase tracking-wider transition-colors ${FOCO_ESCURO}`}
                  >
                    Ver Detalles del Curso<span className="sr-only">: {courseName(recommendedCourse)}</span>
                  </Link>
                </div>
              </div>

              {/* Recent posts feed */}
              <div className="bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-3xl border border-white/5 space-y-6 shadow-xl">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Artículos Relacionados</span>
                </h2>
                
                <div className="space-y-6">
                  {recentPosts.map(p => (
                    <Link 
                      key={p.id} 
                      to={`/blog/${p.slug}`}
                      className={`block group border-b border-white/5 pb-4 last:border-0 last:pb-0 rounded-sm ${FOCO_ESCURO}`}
                    >
                      <span className="text-[10px] uppercase font-bold text-[#D4AF37] tracking-wider block mb-1">
                        {p.category}
                      </span>
                      <h3 className="text-white font-bold text-sm group-hover:text-[#D4AF37] transition-colors duration-200 line-clamp-2 leading-snug">
                        {p.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-2">
                        <time dateTime={p.date}>{formatDateEs(p.date)}</time>
                        <span aria-hidden="true">•</span>
                        <span>{p.readTime}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

            </aside>

          </div>

        </div>
      </div>
    </>
  );
};
