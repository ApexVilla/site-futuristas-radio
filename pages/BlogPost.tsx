import React from 'react';
import { useParams, Link } from '../components/Router';
import { blogPosts, courses } from '../data';
import { imageProps, fallbackTo } from '../images';
import { SEO } from '../components/SEO';
import { Calendar, User, Clock, ArrowLeft, BookOpen, MessageCircle } from 'lucide-react';
import { FOCO_ESCURO } from '../components/foco';

export const BlogPost: React.FC = () => {
  const { slug } = useParams('/blog/:slug');
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#121316] flex flex-col items-center justify-center text-center px-4 py-20">
        <h1 className="text-4xl font-bold text-white mb-4">Artículo No Encontrado</h1>
        <p className="text-gray-400 mb-8 max-w-md">Lo sentimos, el artículo del blog que buscas no existe o ha sido movido.</p>
        <Link 
          to="/blog" 
          className={`px-6 py-3 rounded-full bg-[#800020] text-white hover:bg-[#a00028] transition-colors font-semibold ${FOCO_ESCURO}`}
        >
          Volver al Blog
        </Link>
      </div>
    );
  }

  // Get other posts for sidebar recommendations (excluding the current one)
  const recentPosts = blogPosts.filter(p => p.slug !== slug).slice(0, 3);

  // Suggest a course related to this post's category
  const recommendedCourse = courses.find(c => {
    if (post.category.toLowerCase() === 'locución') return c.slug === 'locucion-profesional';
    if (post.category.toLowerCase() === 'oratoria') return c.slug === 'oratoria';
    if (post.category.toLowerCase() === 'podcast') return c.slug === 'podcast';
    if (post.category.toLowerCase() === 'radio') return c.slug === 'produccion-radial';
    return c.slug === 'comunicacion-digital';
  }) || courses[0];

  // Article Schema Markup for Google rich snippets
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': post.title,
    'description': post.description,
    'image': `https://futuristasdelaradio.com${post.image}`,
    'datePublished': post.date,
    'author': {
      '@type': 'Person',
      'name': post.author
    },
    'publisher': {
      '@type': 'EducationalOrganization',
      'name': 'Futuristas de la Radio',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://futuristasdelaradio.com/logo.png'
      }
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://futuristasdelaradio.com/blog/${post.slug}`
    }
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
                {item.replace('* ', '').split('**').map((text, i) => 
                  i % 2 === 1 ? <strong key={i} className="text-[#D4AF37] font-bold">{text}</strong> : text
                )}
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
          {trimmed.split('**').map((text, i) => 
            i % 2 === 1 ? <strong key={i} className="text-[#D4AF37] font-bold">{text}</strong> : text
          )}
        </p>
      );
    });
  };

  return (
    <>
      <SEO 
        title={post.title}
        description={post.description}
        keywords={post.keywords}
        schemaJson={articleSchema}
      />

      {/* md:pt-36: o header no topo mede 128 px a partir de 768 px e cobria o "Volver al Blog".
          overflow-x-clip: os brilhos de 384 px vazavam da tela de 360 px. */}
      <div className="bg-[#121316] min-h-screen pt-24 md:pt-36 pb-20 text-white relative overflow-x-clip">
        {/* Glow graphics */}
        <div aria-hidden="true" className="absolute top-40 right-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-40 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Back button */}
          <div className="mb-8">
            <Link to="/blog" className={`inline-flex items-center gap-2 py-3 -my-3 text-gray-400 hover:text-[#D4AF37] transition-colors font-medium text-sm rounded-sm ${FOCO_ESCURO}`}>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver al Blog</span>
            </Link>
          </div>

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
                    <time dateTime={post.date}>{post.date}</time>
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
                  <p className="text-sm text-gray-400">Si quieres dar el salto profesional, inscríbete hoy y entrena tu voz con profesionales certificados.</p>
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
                  Conviértete en Experto en {recommendedCourse.title}
                </h2>
                <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                  Lleva tus habilidades al siguiente nivel con clases presenciales en cabina y asesorías online.
                </p>
                <div className="pt-2">
                  <Link
                    to={`/cursos/${recommendedCourse.slug}`}
                    className={`w-full py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#c49e27] text-[#121316] font-bold text-center block text-sm uppercase tracking-wider transition-colors ${FOCO_ESCURO}`}
                  >
                    Ver Detalles del Curso<span className="sr-only">: {recommendedCourse.title}</span>
                  </Link>
                </div>
              </div>

              {/* Recent posts feed */}
              <div className="bg-[#1C1D21]/80 backdrop-blur-md p-6 rounded-3xl border border-white/5 space-y-6 shadow-xl">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  <span>Otros Artículos</span>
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
                        <time dateTime={p.date}>{p.date}</time>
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
