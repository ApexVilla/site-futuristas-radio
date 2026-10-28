// Datas "AAAA-MM-DD" (sem hora) são lidas pelo Date como meia-noite UTC. Em fuso negativo,
// como o da Venezuela (UTC-4), new Date('2025-01-01').getFullYear() devolve 2024.
// O ano vem direto da string; só cai no Date para formatos inesperados.
export const anoDe = (data: string): string => {
  const m = /^(\d{4})-\d{2}-\d{2}/.exec(data);
  if (m) return m[1];
  const d = new Date(data);
  return Number.isNaN(d.getTime()) ? '' : String(d.getFullYear());
};

/** Iniciais (até 2 letras) para avatar sem foto. */
export const iniciaisDe = (nome: string): string =>
  nome
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.charAt(0).toLocaleUpperCase('es'))
    .join('');
