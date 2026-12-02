import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import type { Preview } from "@storybook/react-vite";
import { type PropsWithChildren, useEffect, useLayoutEffect, useState } from "react";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import { cn } from "../src/lib/cn";
import "../src/styles/theme.css";
import { type DocsThemeName, docsThemes, toDocsThemeName } from "./docs-theme";

/**
 * O tema vale para a página inteira, em story e em docs (DM-4): `data-theme` vai no `<html>`, e com ele o
 * `color-scheme` e o fundo do `body` (theme.css). Overlays vão por portal para o `<body>` e herdam daí.
 */
function useHtmlTheme(theme: DocsThemeName) {
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
}

/**
 * Tema global lido de dentro da página de docs. No Storybook 10.6 o `DocsContext` não expõe os globals na API
 * pública: o valor inicial vem de `context.store.userGlobals.globals` (já com o tema da URL) e as trocas na barra
 * chegam pelo evento `GLOBALS_UPDATED` do canal, sem recarregar a página.
 */
function useDocsGlobalTheme(context: DocsContainerProps["context"]): DocsThemeName {
  const [theme, setTheme] = useState<DocsThemeName>(() => {
    const store = (context as unknown as { store?: { userGlobals?: { globals?: Record<string, unknown> } } }).store;
    return toDocsThemeName(store?.userGlobals?.globals?.theme ?? context.projectAnnotations.initialGlobals?.theme);
  });
  useEffect(() => {
    const onGlobals = ({ globals }: { globals: Record<string, unknown> }) => setTheme(toDocsThemeName(globals.theme));
    context.channel.on(GLOBALS_UPDATED, onGlobals);
    return () => context.channel.off(GLOBALS_UPDATED, onGlobals);
  }, [context.channel]);
  return theme;
}

/**
 * Listras das tabelas das páginas MDX: o Storybook usa um cinza-azulado fixo no escuro (#454c54, 2,3:1 com o preto),
 * que não segue o espelho. Aqui as linhas pares levam `muted` nos dois temas. Não pega a tabela de props.
 */
const docsTableStripes = ".sbdocs.sbdocs-content > table tr:nth-of-type(2n) { background-color: var(--gc-muted); }";

/** Contêiner das docs (DM-8): troca o tema do Storybook (fundo, texto, código, tabela de props) junto com o do DS. */
function ThemedDocsContainer({ context, children }: PropsWithChildren<DocsContainerProps>) {
  const theme = useDocsGlobalTheme(context);
  useHtmlTheme(theme);
  return (
    <DocsContainer context={context} theme={docsThemes[theme]}>
      <style>{docsTableStripes}</style>
      {children}
    </DocsContainer>
  );
}

/**
 * Altura mínima do decorator na story isolada, por `layout`. Em `padded` o Storybook põe 16px de padding no `<body>`
 * (`.sb-main-padded`): `min-h-screen` somado a ele deixava 32px de rolagem vertical em toda story; por isso desconta
 * 2rem. Em `centered` o Storybook já centraliza no `<body>`, e o fundo do `<body>` segue o tema (theme.css), então
 * não há altura mínima.
 */
function storyMinHeight(layout: unknown) {
  if (layout === "padded") return "min-h-[calc(100vh-2rem)]";
  if (layout === "centered") return undefined;
  return "min-h-screen";
}

function ThemeDecorator({ theme, minHeight, children }: PropsWithChildren<{ theme: DocsThemeName; minHeight?: string }>) {
  useHtmlTheme(theme);
  return (
    <div
      data-theme={theme}
      // Altura de tela só na story isolada: nas docs, cada story embutida ocupa a altura do conteúdo (ML-009).
      className={cn("bg-base p-6 font-sans text-body font-normal text-content", minHeight)}
    >
      {children}
    </div>
  );
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Tema",
      toolbar: {
        title: "Tema",
        icon: "contrast",
        items: [
          { value: "light", title: "Claro" },
          { value: "dark", title: "Escuro" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  parameters: {
    layout: "fullscreen",
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    // O fundo segue o tema do DS (barra "Tema" e `bg-base` no decorator). Sem a ferramenta Backgrounds, que oferecia
    // fundos fora dos tokens, sem acompanhar o tema; a grade dela sai junto (D-31).
    backgrounds: { disable: true },
    docs: { container: ThemedDocsContainer },
    options: {
      // Na barra lateral, título de um nível só (Introdução) é "órfão" e o Storybook sempre o desenha antes das
      // seções, qualquer que seja esta ordem. Por isso Padrões tem dois níveis ("Padrões/Telas") e fica por último.
      storySort: {
        order: [
          "Introdução",
          "Marca",
          // Fundações: as stories do próprio arquivo primeiro, depois Fundações/Tema.
          "Fundações",
          ["*", "Tema"],
          "Ações",
          "Formulário",
          "Navegação",
          "Conteúdo",
          "Padrões",
        ],
      },
    },
  },
  decorators: [
    (Story, ctx) => (
      <ThemeDecorator
        theme={toDocsThemeName(ctx.globals.theme)}
        minHeight={ctx.viewMode === "story" ? storyMinHeight(ctx.parameters.layout) : undefined}
      >
        <Story />
      </ThemeDecorator>
    ),
  ],
};

export default preview;
