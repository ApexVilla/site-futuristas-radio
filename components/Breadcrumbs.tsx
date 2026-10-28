import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from './Router';
import type { BreadcrumbItem } from '../lib/head';
import { FOCO_ESCURO } from './foco';

interface BreadcrumbsProps {
  /** Mesma lista passada ao <SEO breadcrumbs>, para o visível bater com o BreadcrumbList. */
  items: BreadcrumbItem[];
  className?: string;
}

/** Trilha "Inicio › Seção › Página" no estilo do antigo link "Volver a …". */
export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = 'mb-8' }) => (
  <nav aria-label="Ruta de navegación" className={className}>
    <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-gray-400">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <li key={`${item.name}-${index}`} className="flex items-center gap-2 min-w-0">
            {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-600 shrink-0" aria-hidden="true" />}
            {isLast || !item.path ? (
              <span aria-current={isLast ? 'page' : undefined} className="text-gray-300 truncate max-w-[14rem] sm:max-w-md">
                {item.name}
              </span>
            ) : (
              // Área de toque maior (py-3 -my-3) sem mudar o desenho; foco dourado.
              <Link to={item.path} className={`inline-block py-3 -my-3 rounded-sm hover:text-[#D4AF37] transition-colors ${FOCO_ESCURO}`}>
                {item.name}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default Breadcrumbs;
