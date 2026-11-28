import { useEffect, useState } from 'react';
import { useI18n } from '../../i18n';
import { tagLanguage, tagRoute, tagTheme } from '../../analytics/clarity';

/**
 * Lê o tema resolvido direto do documento em vez de instanciar `useTheme`.
 * O toggle do Navbar é outra instância do hook, e o evento `storage` não chega
 * à mesma aba — uma cópia local ficaria desatualizada até um reload, gravando
 * a tag `theme` errada. Aqui cobrimos os dois caminhos que definem o tema:
 * o atributo `data-theme` (override do usuário) e `prefers-color-scheme`.
 */
function readResolvedTheme(): string {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return 'light';
  }

  const override = document.documentElement?.dataset?.theme;
  if (override === 'light' || override === 'dark') {
    return override;
  }

  if (!window.matchMedia) {
    return 'light';
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function useResolvedTheme(): string {
  const [theme, setTheme] = useState(readResolvedTheme);

  useEffect(() => {
    const update = () => setTheme(readResolvedTheme());
    const media = window.matchMedia?.('(prefers-color-scheme: dark)');

    media?.addEventListener('change', update);
    const observer =
      typeof MutationObserver === 'undefined'
        ? null
        : new MutationObserver(update);
    observer?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    update();

    return () => {
      media?.removeEventListener('change', update);
      observer?.disconnect();
    };
  }, []);

  return theme;
}

/**
 * Componente sem markup: publica no Microsoft Clarity os metadados de navegação
 * que o snippet sozinho não distingue numa SPA com rotas por hash — rota atual,
 * capítulo da documentação, idioma e tema. Falha em silêncio se o script estiver
 * bloqueado (a chamada fica na fila do snippet ou é descartada).
 */
function AnalyticsTags() {
  const { language, route, docSection } = useI18n();
  const theme = useResolvedTheme();

  useEffect(() => {
    tagRoute(route, docSection);
  }, [route, docSection]);

  useEffect(() => {
    tagLanguage(language);
  }, [language]);

  useEffect(() => {
    tagTheme(theme);
  }, [theme]);

  return null;
}

export default AnalyticsTags;
