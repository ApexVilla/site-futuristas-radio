import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  schemaJson?: Record<string, any> | Record<string, any>[];
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = 'Curso de locución en Venezuela, Academia de locución en Venezuela, oratoria, hablar en público, curso de voz, podcast profesional',
  canonicalUrl,
  schemaJson
}) => {
  useEffect(() => {
    // 1. Update document title
    document.title = `${title} | Futuristas de la Radio - Academia Premium`;

    // 2. Helper to set meta tag
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Update standard meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    setMetaTag('robots', 'index, follow');

    // Update Open Graph tags for rich social sharing
    setMetaTag('og:title', `${title} | Futuristas de la Radio`);
    setMetaTag('og:description', description);
    setMetaTag('og:type', 'website');
    setMetaTag('og:url', canonicalUrl || window.location.href);
    setMetaTag('og:image', 'https://futuristasdelaradio.com/logo-share.png');
    setMetaTag('og:site_name', 'Futuristas de la Radio');

    // Update Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', `${title} | Futuristas de la Radio`);
    setMetaTag('twitter:description', description);

    // 3. Update Canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl || window.location.href);

    // 4. Inject JSON-LD Schema Markup
    // Remove existing dynamic schema script tags
    const existingScripts = document.querySelectorAll('script[data-dynamic-schema="true"]');
    existingScripts.forEach(script => script.remove());

    // Always inject Default Organization schema
    const defaultOrgSchema = {
      '@context': 'https://schema.org',
      '@type': 'EducationalOrganization',
      '@id': 'https://futuristasdelaradio.com/#organization',
      'name': 'Futuristas de la Radio',
      'url': 'https://futuristasdelaradio.com',
      'logo': 'https://futuristasdelaradio.com/logo.png',
      'description': 'Academia y Escuela de Locución, Oratoria, Radio y Podcast con más de 21 años de trayectoria profesional en Venezuela.',
      'telephone': '+58-412-111-08-78',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Urbanización La Campiña, cabina de grabación y capacitación',
        'addressLocality': 'Caracas',
        'addressRegion': 'Distrito Capital',
        'postalCode': '1050',
        'addressCountry': 'VE'
      },
      'geo': {
        '@type': 'GeoCoordinates',
        'latitude': '10.4910',
        'longitude': '-66.8794'
      },
      'sameAs': [
        'https://www.instagram.com/futuristasdelaradio',
        'https://www.facebook.com/futuristasdelaradio'
      ]
    };

    const schemasToInject = [defaultOrgSchema];

    if (schemaJson) {
      if (Array.isArray(schemaJson)) {
        schemasToInject.push(...schemaJson);
      } else {
        schemasToInject.push(schemaJson);
      }
    }

    schemasToInject.forEach(schema => {
      const scriptElement = document.createElement('script');
      scriptElement.setAttribute('type', 'application/ld+json');
      scriptElement.setAttribute('data-dynamic-schema', 'true');
      scriptElement.textContent = JSON.stringify(schema);
      document.head.appendChild(scriptElement);
    });

  }, [title, description, keywords, canonicalUrl, schemaJson]);

  return null; // This component doesn't render visual DOM elements, only manages <head>
};

// Helpers to build schemas easily
export const buildCourseSchema = (course: {
  title: string;
  description: string;
  slug: string;
  price?: number;
  duration?: string;
}) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    'name': course.title,
    'description': course.description,
    'provider': {
      '@type': 'EducationalOrganization',
      'name': 'Futuristas de la Radio',
      'sameAs': 'https://futuristasdelaradio.com'
    },
    'offers': {
      '@type': 'Offer',
      'price': course.price || '85.00',
      'priceCurrency': 'USD',
      'category': 'Paid'
    },
    'hasCourseInstance': {
      '@type': 'CourseInstance',
      'courseMode': 'blended',
      'duration': course.duration || '8 Weeks',
      'courseWorkload': 'PT40H'
    }
  };
};

export const buildFAQSchema = (faqs: { question: string; answer: string }[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
};
