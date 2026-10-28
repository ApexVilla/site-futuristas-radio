// Formatação determinística: o mesmo texto no HTML pré-renderizado (Node) e
// no navegador. Intl/toLocaleDateString varia com o fuso e o ICU de cada
// ambiente e quebraria a hidratação.

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** "2026-05-15" → "15 de mayo de 2026". Entrada inválida volta sem mudança. */
export const formatDateEs = (isoDate: string): string => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDate);
  if (!m) return isoDate;
  const month = MESES[Number(m[2]) - 1];
  if (!month) return isoDate;
  return `${Number(m[3])} de ${month} de ${m[1]}`;
};

/** Primeiro número de um texto: "12 Semanas" → 12, "48 Horas Académicas" → 48. */
export const leadingNumber = (text: string | undefined): number | null => {
  const m = /\d+/.exec(text || '');
  return m ? Number(m[0]) : null;
};
