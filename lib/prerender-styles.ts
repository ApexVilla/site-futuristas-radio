// Estilos de elemento do HTML pré-renderizado.
//
// A CSP de produção (style-src 'self', sem 'unsafe-inline') bloqueia atributos
// style="" vindos do HTML. Por isso a pré-renderização troca cada style=""
// por data-ss="" (mesmo texto) e gera uma folha externa com uma regra
// [data-ss="…"]{…!important}: o primeiro desenho já sai igual ao estado
// inicial das animações. Antes de hidratar, o cliente devolve cada valor ao
// elemento pelo CSSOM (permitido pela CSP) e remove o atributo, deixando o
// DOM exatamente como o React espera.

export const PRERENDER_STYLE_ATTR = 'data-ss';

export const restorePrerenderStyles = (root: ParentNode): void => {
  root.querySelectorAll<HTMLElement | SVGElement>(`[${PRERENDER_STYLE_ATTR}]`).forEach(el => {
    el.style.cssText = el.getAttribute(PRERENDER_STYLE_ATTR) || '';
    el.removeAttribute(PRERENDER_STYLE_ATTR);
  });
};
