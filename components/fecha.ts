/** Iniciais (até 2 letras) para avatar sem foto. */
export const iniciaisDe = (nome: string): string =>
  nome
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.charAt(0).toLocaleUpperCase('es'))
    .join('');
