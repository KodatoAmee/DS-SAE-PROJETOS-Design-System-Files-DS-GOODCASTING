import type { Meta, StoryObj } from "@storybook/react-vite";
import { Link } from "./Link";

const meta = {
  title: "Ações/Link",
  component: Link,
  tags: ["autodocs"],
  args: { href: "#", children: "Ver tudo" },
  argTypes: {
    variant: { control: "inline-radio", options: ["default", "underline"] },
    size: { control: "inline-radio", options: ["label-s", "action", "body"] },
    external: { control: "boolean" },
    // Depreciada e sem efeito: fora da tabela de props e sem controle (acioná-lo só gerava o aviso no console).
    caps: { table: { disable: true } },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Âncora (\`<a>\`) de texto para navegar. Peso 400 (\`font-normal\`), cor \`brand-text\` em todos os estados (#057571 no claro, 5,54:1 sobre branco; #81D8D0 no escuro, 12,67:1 sobre preto). No hover o texto não muda de cor: ganha sublinhado na própria cor do texto, com o mesmo contraste. Em \`underline\`, o traço de repouso (1px) passa a 2px.

**Quando usar.** Navegar para outra página ou âncora: "Ajuda", "Ver tudo", termos legais, links dentro de parágrafos. \`underline\` quando o link precisa ser identificável sem hover (texto corrido, WCAG 1.4.1).

**Quando não usar.** Para executar uma ação na mesma página (abrir gaveta, salvar casting), use \`Button\` (\`tertiary\` quando a ação deve aparecer só como texto, na cor \`content\`). Não use link sem \`href\`.

**Anatomia.** Texto · sublinhado deslocado 4px, sempre na cor do texto (em \`underline\`: 1px em repouso, 2px no hover; em \`default\`: só no hover, 1px) · texto oculto "(abre em nova janela)" quando \`external\`.

**Acessibilidade.** Elemento \`<a href>\` nativo: Enter ativa; foco visível com o anel do sistema (\`focusRing\`), de 2px \`brand-text\` deslocado 2px. \`external\` adiciona \`target="_blank"\`, \`rel="noopener"\` e o aviso "(abre em nova janela)" só para leitores de tela. Em texto corrido prefira \`variant="underline"\`, pois cor sozinha não distingue o link.
        `,
      },
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: "Padrão",
  parameters: {
    docs: {
      description: {
        story: "Sem sublinhado em repouso. Passe o mouse: aparece o sublinhado de 1px na cor do texto (`brand-text`), que não muda.",
      },
    },
  },
};
export const Underline: Story = {
  name: "Sublinhado",
  args: { variant: "underline" },
  parameters: {
    docs: {
      description: {
        story: "Sublinhado de 1px na cor do texto em repouso. Passe o mouse: o traço vai a 2px, ainda na cor do texto; o texto não muda.",
      },
    },
  },
};
export const Externo: Story = {
  args: { external: true, href: "https://example.com", children: "Política de privacidade" },
};

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-baseline gap-6">
      <Link {...args} size="label-s">Label S · 12/16</Link>
      <Link {...args} size="action">Action · 15/20</Link>
      <Link {...args} size="body">Body · 14/20</Link>
    </div>
  ),
};

export const EmTextoCorrido: Story = {
  name: "Em texto corrido",
  render: () => (
    <p className="max-w-[480px] text-body font-normal">
      Ao continuar, você aceita os{" "}
      <Link href="#" variant="underline">
        termos de uso
      </Link>{" "}
      e a{" "}
      <Link href="https://example.com" variant="underline" external>
        política de privacidade
      </Link>
      .
    </p>
  ),
};

export const Playground: Story = { name: "Área de testes" };
