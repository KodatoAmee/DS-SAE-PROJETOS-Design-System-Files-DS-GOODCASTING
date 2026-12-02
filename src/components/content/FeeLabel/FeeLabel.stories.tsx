import type { Meta, StoryObj } from "@storybook/react-vite";
import { FeeLabel } from "./FeeLabel";

const meta = {
  title: "Conteúdo/FeeLabel",
  component: FeeLabel,
  tags: ["autodocs"],
  args: { amount: 2500 },
  argTypes: {
    amount: {
      control: { type: "select", labels: { "a-definir": "A definir", "a-combinar": "A combinar" } },
      options: [1200, 2500, 8000, 15000, "a-definir", "a-combinar"],
    },
    upTo: { control: "boolean" },
    size: { control: "inline-radio", options: ["s", "m"] },
    align: { control: "inline-radio", options: ["start", "end"] },
    currency: { control: "inline-radio", options: ["BRL", "EUR", "USD"] },
    locale: { control: "inline-radio", options: ["pt-BR", "pt-PT"] },
    caption: { control: "text" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Cachê de um casting ou personagem: legenda "Cachê" (\`text-label-s\`, 12/16, \`content-mid\`) e valor em 600, com o "até" em 400. Dois tamanhos do valor: \`s\` = \`text-title-s\` (16/24, padrão, no cartão) e \`m\` = \`text-title\` (18/24, no detalhe).

**Quando usar.** Em \`CastingCard\`, no detalhe do casting e na lista de personagens.

**Quando não usar.** Para pagamentos, faturas ou saldo: não é componente de preço.

**Anatomia.** Coluna alinhada à esquerda (\`align="start"\`, padrão) ou à direita (\`end\`) · legenda opcional (\`caption\`; \`null\` esconde) · linha do valor em \`font-semibold\` (600) e \`tabular-nums\`: "até " opcional em \`font-normal\` (400), só com valor numérico · valor (\`Intl.NumberFormat\`, sem casas decimais) ou "A definir" / "A combinar".

**Acessibilidade.** Texto puro, lido na ordem visual ("Cachê, até R$ 8.000"). Números com \`tabular-nums\`.
        `,
      },
    },
  },
} satisfies Meta<typeof FeeLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = { name: "Padrão" };
export const Ate: Story = { name: "Até (maior cachê)", args: { amount: 8000, upTo: true } };
export const ADefinir: Story = { name: "A definir", args: { amount: "a-definir" } };
export const Euro: Story = { name: "Euro (pt-PT)", args: { amount: 1200, currency: "EUR", locale: "pt-PT" } };
export const Grande: Story = { name: "Tamanho M", args: { amount: 15000, size: "m" } };

export const Playground: Story = { name: "Área de testes" };
