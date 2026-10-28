import React, { useState } from 'react';
import { Link } from '../components/Router';
import { blogPosts } from '../data';
import { imageProps, fallbackTo } from '../images';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { formatDateEs } from '../lib/format';
import { absoluteUrl, DIRECTOR_ID, ORGANIZATION_ID, SITE_NAME, SITE_URL } from '../lib/site';
import { m } from 'framer-motion';
import { Calendar, User, Clock, ArrowRight, Check } from 'lucide-react';
import { MotionProvider } from '../components/MotionProvider';
import { FOCO_ESCURO, AREA_TOQUE } from '../components/foco';

export const BlogMain: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  // Categories list
  const categories = ['Todos', 'Locución', 'Oratoria', 'Voz', 'Podcast', 'Radio'];

  // Filter posts
  const filteredPosts = selectedCategory === 'Todos'
    ? blogPosts
    : blogPosts.filter(post => post.category === selectedCategory);

  // Get featured post (the first one)
  const featuredPost = blogPosts[0];

  const breadcrumbs = [{ name: 'Inicio', path: '/' }, { name: 'Blog' }];

  const blogSchema = {
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    'name': `Blog de ${SITE_NAME}`,
    'url': `${SITE_URL}/blog`,
    'inLanguage': 'es',
    'publisher': { '@id': ORGANIZATION_ID },
    'blogPost': blogPosts.map(post => ({
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}/blog/${post.slug}#article`,
      'headline': post.title,
      'url': `${SITE_URL}/blog/${post.slug}`,
      'image': absoluteUrl(post.image),
      'datePublished': post.date,
      'author': { '@id': DIRECTOR_ID },
    })),
  };

  return (
    <MotionProvider>
      <SEO
        title="Blog de Locución, Oratoria y Podcast"
        description="Consejos de locución, ejercicios de dicción, oratoria y podcast: guías prácticas de la academia Futuristas de la Radio para entrenar tu voz paso a paso."
        schemaJson={blogSchema}
        breadcrumbs={breadcrumbs}
      />

      {/* md:pt-36: o header no topo mede 128 px a partir de 768 px. overflow-x-clip: os brilhos de
          384 px vazavam da tela de 360 px. */}
      <div className="bg-[#121316] min-h-screen pt-24 md:pt-36 pb-20 text-white relative overflow-x-clip">
        {/* Glow decorative graphics */}
        <div aria-hidden="true" className="absolute top-20 left-0 w-96 h-96 bg-[#800020]/10 rounded-full blur-[120px] pointer-events-none" />
        <div aria-hidden="true" className="absolute bottom-20 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Breadcrumbs */}
          <Breadcrumbs items={breadcrumbs} />

          {/* Header Portal Title */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800020]/25 text-[#D4AF37] border border-[#D4AF37]/20 inline-block mb-4">
              Academia & Conocimiento
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              El Blog de Locución de los <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#FFF] to-[#D4AF37]">Futuristas de la Radio</span>
            </h1>
            <p className="text-gray-400 text-lg">
              Recursos premium, consejos prácticos de oratoria, guías de locución comercial y tendencias digitales para dominar el uso de tu voz.
            </p>
          </div>

          {/* Featured Post (Visual Wow) */}
          {featuredPost && selectedCategory === 'Todos' && (
            <m.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-[#1C1D21]/80 backdrop-blur-md rounded-3xl border border-white/5 overflow-hidden shadow-2xl mb-16 hover:border-[#D4AF37]/25 transition-colors duration-300 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                <div className="lg:col-span-7 h-64 lg:h-auto overflow-hidden relative">
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#121316]/80 via-transparent to-transparent z-10" />
                  <img
                    {...imageProps(featuredPost.image, '(min-width: 1024px) 710px, 100vw')}
                    alt={featuredPost.imageAlt ?? featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={fallbackTo('/img/course-locution.webp')}
                  />
                  <span className="absolute top-6 left-6 z-20 px-3 py-1 rounded-full text-xs font-bold bg-[#800020] text-white">
                    {featuredPost.category}
                  </span>
                </div>
                
                <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center space-y-6">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" /> <time dateTime={featuredPost.date}>{formatDateEs(featuredPost.date)}</time>
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {featuredPost.readTime}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#D4AF37] transition-colors duration-300 leading-snug">
                    {featuredPost.title}
                  </h2>
                  
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                    {featuredPost.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs text-gray-400 font-semibold pb-4">
                    <User className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>Por {featuredPost.author}</span>
                  </div>

                  <div>
                    <Link
                      to={`/blog/${featuredPost.slug}`}
                      className={`inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#800020] hover:bg-[#a00028] text-white font-bold transition-all text-sm uppercase tracking-wider ${FOCO_ESCURO}`}
                    >
                      <span>Leer Artículo Completo<span className="sr-only">: {featuredPost.title}</span></span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </m.div>
          )}

          {/* Categories Filtering tabs: o filtro ativo tem aria-pressed e um ícone de check
              (não depende só da cor). Área de toque de 44 px invisível (::after), sem mudar o desenho. */}
          <div role="group" aria-label="Filtrar artículos por categoría" className="flex items-center justify-center gap-2 flex-wrap mb-12">
            {categories.map(cat => {
              const ativo = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={ativo}
                  onClick={() => setSelectedCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border ${AREA_TOQUE} ${FOCO_ESCURO} ${ativo ? 'bg-[#D4AF37] text-[#121316] border-[#D4AF37]' : 'bg-[#1C1D21] text-gray-400 border-white/5 hover:border-white/20 hover:text-white'}`}
                >
                  {ativo && <Check className="w-3.5 h-3.5" strokeWidth={3} aria-hidden="true" />}
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">{filteredPosts.length} artículos en {selectedCategory}</p>

          {/* Blog posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <m.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="bg-[#1C1D21]/80 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden shadow-xl hover:border-[#D4AF37]/25 transition-colors duration-300 flex flex-col h-full group"
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    {...imageProps(post.image, '(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw')}
                    alt={post.imageAlt ?? post.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={fallbackTo('/img/course-locution.webp')}
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold bg-[#800020] text-white">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-3">
                    {/* Metadados em text-gray-400 (já usado no site): o gray-500 a 11 px tinha contraste ~3,5:1. */}
                    <div className="flex items-center gap-3 text-[11px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" aria-hidden="true" /> <time dateTime={post.date}>{formatDateEs(post.date)}</time>
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" /> {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors duration-200 line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed line-clamp-3">
                      {post.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 flex items-center gap-1.5 font-medium">
                      <User className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>{post.author}</span>
                    </span>
                    {/* Área de toque de 44 px (py-3 -my-3) e nome único: os 6 "Leer Más" levavam a artigos diferentes. */}
                    <Link
                      to={`/blog/${post.slug}`}
                      className={`text-xs font-bold text-[#D4AF37] flex items-center gap-1 py-3 -my-3 group-hover:underline rounded-sm ${FOCO_ESCURO}`}
                    >
                      <span>Leer Más<span className="sr-only"> sobre {post.title}</span></span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </m.article>
            ))}
          </div>

        </div>
      </div>
    </MotionProvider>
  );
};
