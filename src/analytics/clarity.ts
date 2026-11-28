/**
 * Integração com o Microsoft Clarity.
 *
 * O snippet de carregamento (com o Project ID) vive somente em `index.html`,
 * onde precisa rodar antes do React para não perder o começo da sessão, e é
 * copiado para as páginas de docs por `scripts/prerender-docs.mjs`. Este módulo
 * concentra apenas os helpers
 * de marcação: a landing usa roteamento por hash, e uma mudança de `#/docs/...`
 * não gera uma nova "page view" sozinha.
 */

type ClarityQueue = ((...args: unknown[]) => void) & { q?: unknown[] };

declare global {
  interface Window {
    clarity?: ClarityQueue;
  }
}

/**
 * Enfileira uma chamada para o Clarity. Antes do script assíncrono carregar,
 * `window.clarity` é a fila oficial do snippet, então a chamada não se perde.
 */
function clarity(...args: unknown[]) {
  if (typeof window === 'undefined') {
    return;
  }

  window.clarity?.(...args);
}

/** Tag da rota atual, para filtrar replays por página e por capítulo da doc. */
export function tagRoute(route: string, docSection: string) {
  clarity('set', 'page_route', route);
  clarity('set', 'doc_section', docSection);
}

/** Tag do idioma ativo (pt-BR / en-US). */
export function tagLanguage(language: string) {
  clarity('set', 'language', language);
}

/** Tag do tema resolvido (light / dark). */
export function tagTheme(theme: string) {
  clarity('set', 'theme', theme);
}
