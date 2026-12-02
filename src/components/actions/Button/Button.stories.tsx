import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta = {
  title: "Ações/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Candidatar" },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "brand", "secondary", "tertiary"] },
    size: { control: "inline-radio", options: ["s", "m", "l"] },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Gatilho de ação. Cantos arredondados (\`rounded-control\`, 12px), texto em caixa normal e peso 500 (\`font-medium\`).

**Quando usar.** \`primary\` para a ação principal da tela (uma só). \`secondary\` para alternativas. \`tertiary\` para ações de baixa ênfase em barras e listas (Filtros, Exibir).

**Quando não usar.** Para navegar entre páginas, use \`Link\`. Para só um ícone, use \`IconButton\`.

**Anatomia.** Contêiner (40 / 48 / 56px de altura, borda 1px, \`rounded-control\`) · ícone opcional de 16px · rótulo (\`text-label\` 13/18 no \`s\`; \`text-action\` 15/20 no \`m\` e no \`l\`). No \`secondary\` (contorno \`line\`), o hover pinta o fundo de Azul Tiffany 20% (\`bg-brand/20\`) e a borda continua \`line\`: texto 19,00:1 no claro e 14,76:1 no escuro, borda 21:1. A Tiffany não vai para a borda, que sobre branco teria 1,66:1. Hover e pressionado são iguais em cada variante: \`primary\` vai a \`inverse-hover\` (fundo e borda); \`brand\` a 85% de opacidade; \`secondary\` ganha o fundo \`bg-brand/20\`; \`tertiary\` cai a 60% de opacidade (texto 5,74:1 sobre a base e 5,44:1 sobre \`canvas\` no claro; 7,37:1 e 6,97:1 no escuro). O pressionado (\`active:\`) dá o retorno no toque, onde não há hover. Em \`brand\` e \`tertiary\`, com foco de teclado, a opacidade fica em 100% para o anel manter o contraste. Desabilitado e carregando ignoram o ponteiro (\`pointer-events-none\`).

**Acessibilidade.** \`type="button"\` por padrão. Em \`loading\` recebe \`aria-busy\` e \`aria-disabled\`, mantendo o foco. Use \`size="l"\` (56px) em telas de toque.
        `,
      },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = { name: "Primário", args: { variant: "primary" } };
export const Brand: Story = { name: "Marca (Tiffany)", args: { variant: "brand", children: "Completar perfil" } };
export const Secondary: Story = { name: "Secundário", args: { variant: "secondary" } };
export const Tertiary: Story = { name: "Terciário", args: { variant: "tertiary", children: "Filtros" } };

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-end gap-4">
      <Button {...args} size="s">S · 40</Button>
      <Button {...args} size="m">M · 48</Button>
      <Button {...args} size="l">L · 56</Button>
    </div>
  ),
};

export const Estados: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Desabilitado, carregando e com ícone. Hover e pressionado não dá para forçar na story: passe o ponteiro ou mantenha o clique (no toque, mantenha o dedo) sobre um botão; o pressionado repete o hover da variante.",
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <Button disabled>Desabilitado</Button>
      <Button variant="secondary" disabled>Desabilitado</Button>
      <Button loading>Processando</Button>
      <Button variant="secondary" iconEnd="arrow-right">Continuar</Button>
      <Button variant="tertiary" iconStart="filter">Filtros</Button>
    </div>
  ),
};

export const LarguraTotal: Story = {
  name: "Largura total",
  args: { fullWidth: true, children: "Continuar" },
  render: (args) => (
    <div className="max-w-99.5">
      <Button {...args} />
    </div>
  ),
};

export const Playground: Story = { name: "Área de testes" };
