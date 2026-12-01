import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  // ptbr-ui.js: tradução pt-BR da interface (carregado em manager-head/preview-head).
  staticDirs: ["./public"],
  framework: { name: "@storybook/react-vite", options: {} },
  // Tabela de props pelo verificador de tipos do TypeScript. O react-docgen (padrão) lê só a sintaxe
  // do arquivo: perde as props que vêm de outro tipo, como `variant` e `size` de `VariantProps<cva>`,
  // e não segue o componente quando o retorno não é JSX (portal).
  typescript: {
    reactDocgen: "react-docgen-typescript",
    // O Storybook mescla `typescript` só no 1º nível: este objeto substitui o padrão inteiro,
    // então as opções padrão vão repetidas aqui.
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      savePropValueAsString: true,
      // `children` entra na tabela mesmo sem JSDoc (o padrão do react-docgen-typescript o descarta).
      skipChildrenPropWithoutDoc: false,
      // Padrão do plugin: `**/*.stories.tsx`. `.storybook/**` é configuração, não componente: sem esta exclusão o
      // plugin tenta o `preview.tsx` e avisa "Skipping docgen", porque a busca dele (`glob` sem `dot`) não vê `.storybook`.
      exclude: ["**/*.stories.tsx", ".storybook/**"],
      // Padrão: tira da tabela as props herdadas de node_modules (atributos HTML do @types/react).
      // Exceção: `children`, que também vem de lá e é parte da API dos componentes.
      propFilter: (prop) =>
        prop.name === "children" || !prop.parent || !/node_modules/.test(prop.parent.fileName),
    },
  },
  viteFinal: (cfg) => {
    // O vite.config.ts é de biblioteca; o Storybook precisa do build de app.
    if (cfg.build) {
      delete cfg.build.lib;
      delete cfg.build.rollupOptions;
    }
    return cfg;
  },
};

export default config;
