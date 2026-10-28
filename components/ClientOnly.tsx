import React, { ReactNode, useEffect, useState } from 'react';

/**
 * Renderiza os filhos só no navegador, depois da hidratação. Serve para
 * conteúdo que depende da hora/local do visitante (datas geradas na hora) e
 * que não deve ir para o HTML pré-renderizado.
 */
export const ClientOnly: React.FC<{ children: ReactNode; fallback?: ReactNode }> = ({ children, fallback = null }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return <>{mounted ? children : fallback}</>;
};

export default ClientOnly;
