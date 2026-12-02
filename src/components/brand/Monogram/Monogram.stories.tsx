import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ReactNode } from "react";
import { cn } from "../../../lib/cn";
import { Monogram } from "./Monogram";

/** Moldura com o fundo indicado pelo brandbook para cada versão. */
function Fundo({ label, className, theme, children }: { label: string; className: string; theme?: "light" | "dark"; children: ReactNode }) {
  return (
    <figure className="m-0 flex flex-col gap-2">
      <div data-theme={theme} className={cn("flex min-h-40 items-center justify-center border border-line-subtle px-10 py-8", className)}>
        {children}
      </div>
      <figcaption className="text-label-s text-content-mid">{label}</figcaption>
    </figure>
  );
}

const meta = {
  title: "Marca/Monogram",
  component: Monogram,
  tags: ["autodocs"],
  args: { tone: "auto", variant: "simbolo", width: 120, alt: "GD Casting" },
  argTypes: {
    tone: { control: "inline-radio", options: ["auto", "preto", "branco"] },
    variant: { control: "inline-radio", options: ["simbolo", "completa"] },
    width: { control: { type: "range", min: 32, max: 320, step: 4 } },
    alt: { control: "text" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Monograma GD Casting®. O símbolo serve a espaços pequenos (avatar, favicon, ícone do app, telas de acesso).

**Quando usar.** Onde o logotipo não cabe em 120px: Header (56px), avatar, favicon, ícone do app, tela Entrar. \`variant="completa"\` só em tamanhos grandes, como na área de testes (240px).

**Quando não usar.** Quando o logotipo cabe (120px ou mais) e a tela pede a marca por extenso: use o \`Logo\`, o principal elemento de identificação. \`variant="completa"\` em tamanho pequeno: "Casting" fica ilegível (a 56px, o tamanho do Header, já não se lê).

**Anatomia.** \`<span>\` raiz (\`block\`, largura do conteúdo) · \`<img>\` com o vetor oficial: em \`simbolo\`, a pílula GD (recortada na pílula, 618×358); em \`completa\`, pílula, "Casting" e ® · em \`auto\`, duas \`<img>\`, uma por tema. Área de proteção do símbolo: X = 58% da largura (a altura da pílula, p. 20), regra de layout, fora do componente.

**Formas.** \`variant="simbolo"\` (padrão): só o ícone GD. \`variant="completa"\`: símbolo com "Casting" e ®; use em tamanhos grandes, porque "Casting" fica ilegível pequeno.

**Versões.** \`preto\`: sobre fundo claro. \`branco\`: sobre preto ou azul-noite (p. 18). \`auto\`: preto no claro, branco no escuro.

**Tamanho.** Sem mínimo oficial: o brandbook não define valor para o monograma (pendente). Use-o onde o logotipo não cabe em 120px.

**Não fazer.** Alterar cor ou proporção, girar ou aplicar efeitos.

**Acessibilidade.** \`alt="GD Casting"\` por padrão; use \`alt=""\` quando for decorativo ao lado do nome. Em \`auto\`, a versão oculta sai da árvore de acessibilidade.

**Arquivos.** Vetores oficiais da marca, com o texto convertido em contornos (não dependem de fonte).
        `,
      },
    },
  },
} satisfies Meta<typeof Monogram>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CompletaPreto: Story = {
  name: "Completa, preto",
  args: { tone: "preto", variant: "completa", width: 240 },
  render: (args) => (
    <Fundo label="Marca completa sobre branco" theme="light" className="bg-white">
      <Monogram {...args} />
    </Fundo>
  ),
};

export const CompletaBranco: Story = {
  name: "Completa, branco",
  args: { tone: "branco", variant: "completa", width: 240 },
  render: (args) => (
    <Fundo label="Marca completa sobre preto" className="bg-black">
      <Monogram {...args} />
    </Fundo>
  ),
};

export const CompletaAuto: Story = {
  name: "Completa, auto (segue o tema)",
  args: { tone: "auto", variant: "completa", width: 240 },
  render: (args) => (
    <div className="grid gap-6 md:grid-cols-2">
      <Fundo label='Ilha data-theme="light": preto' theme="light" className="bg-base">
        <Monogram {...args} />
      </Fundo>
      <Fundo label='Ilha data-theme="dark": branco' theme="dark" className="bg-base">
        <Monogram {...args} />
      </Fundo>
    </div>
  ),
};

export const Playground: Story = {
  name: "Área de testes",
  args: { variant: "completa", width: 240 },
  parameters: {
    docs: {
      description: {
        story: "Marca completa a 240px. Troque `tone` e `variant` nos controles; em `auto`, troque o tema na barra.",
      },
    },
  },
};
