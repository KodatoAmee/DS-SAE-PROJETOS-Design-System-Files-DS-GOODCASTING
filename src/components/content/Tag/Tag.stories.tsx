import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tag } from "./Tag";

const meta = {
  title: "Conteúdo/Tag",
  component: Tag,
  tags: ["autodocs"],
  args: { children: "New" },
  argTypes: {
    variant: { control: "inline-radio", options: ["plain", "outline", "solid"] },
    size: { control: "inline-radio", options: ["s", "m"] },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Etiqueta de texto curta, em caixa normal e \`font-normal\`, com cantos de pílula (\`rounded-full\`). Dois tamanhos: \`s\` = \`text-caption\` (10/14) e \`m\` = \`text-label-s\` (12/16, padrão). Três variantes: \`plain\` (só texto), \`outline\` (contorno 1px \`line\`) e \`solid\` (fundo \`inverse\`, texto \`on-inverse\`).

**Quando usar.** Sinalizar novidade ("Novo"), destaque ("Urgente"), perfil ("Modelo", "Ator") ou atributo do casting. \`plain\` junto ao nome no cartão; \`outline\`/\`solid\` sobre mídia ou em listas.

**Quando não usar.** Não é botão nem filtro: para seleção use os chips da frente Formulário. Para mensagens de sistema use \`Banner\` ou \`Toast\`.

**Anatomia.** Contêiner (borda/fundo opcionais) · rótulo.

**Acessibilidade.** É texto estático: o conteúdo é lido em sequência com o que estiver ao lado. Se a etiqueta for só visual (redundante), aplique \`aria-hidden\`. Mantenha o texto curto e escreva em caixa normal: o componente não transforma a caixa, e texto todo em caixa alta pode ser soletrado por leitores de tela.
        `,
      },
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = { name: "Simples", args: { variant: "plain" } };
export const Outline: Story = { name: "Contorno", args: { variant: "outline", children: "Edição limitada" } };
export const Solid: Story = { name: "Sólido", args: { variant: "solid", children: "Últimas unidades" } };

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Tag {...args} variant="outline" size="s">S · 10px</Tag>
      <Tag {...args} variant="outline" size="m">M · 12px</Tag>
    </div>
  ),
};

export const Todas: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Tag>New</Tag>
      <Tag variant="outline">Edição limitada</Tag>
      <Tag variant="solid">Últimas unidades</Tag>
      <Tag variant="solid" size="s">-30%</Tag>
    </div>
  ),
};

export const Playground: Story = { name: "Área de testes" };
