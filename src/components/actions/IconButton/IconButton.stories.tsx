import type { Meta, StoryObj } from "@storybook/react-vite";
import { iconNames } from "../../icon";
import { IconButton } from "./IconButton";

const meta = {
  title: "Ações/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: { icon: "search", label: "Pesquisar" },
  argTypes: {
    icon: { control: "select", options: iconNames },
    variant: { control: "inline-radio", options: ["ghost", "outline"] },
    size: { control: "inline-radio", options: ["s", "m", "l"] },
    badge: { control: "number" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Botão só com ícone de traço fino (Circum Icons, via React Icons), largura igual à altura e cantos \`rounded-control\` (12px). Opcionalmente mostra um contador (\`text-label-s\`, 12/16) ao lado do ícone.

**Quando usar.** Ações recorrentes e reconhecíveis por ícone: abrir menu, pesquisar, fechar, salvar, notificações. \`ghost\` (padrão) em barras de topo; \`outline\` quando o botão precisa de contorno (ex.: fechar dentro de cartões). Para quantidade (− 1 +), use o \`NumberStepper\`.

**Quando não usar.** Se o ícone não for óbvio sozinho, use \`Button\` com rótulo. Para navegar entre páginas, use \`Link\`.

**Anatomia.** Contêiner (32 / 40 / 44px, borda 1px em \`outline\`) · ícone 16 ou 20px · contador opcional (\`text-label-s\`, números tabulares). No \`outline\`, o hover pinta o fundo de Azul Tiffany 20% (\`bg-brand/20\`) e a borda continua \`line\`: ícone 19,00:1 no claro e 14,76:1 no escuro, borda 21:1. A Tiffany não vai para a borda, que sobre branco teria 1,66:1. No \`ghost\`, o hover reduz a opacidade a 60%; com foco de teclado, a opacidade fica em 100% para o anel manter o contraste. Hover e pressionado são iguais nas duas variantes: o pressionado (\`active:\`) dá o retorno no toque, onde não há hover. Desabilitado ignora o ponteiro (\`pointer-events-none\`).

**Acessibilidade.** \`label\` é obrigatório e vira \`aria-label\`; o ícone é decorativo. Com \`badge\` o nome acessível inclui o mesmo número exibido ("Salvos, 2"; acima de 99, "Salvos, 99+") e o contador visual fica \`aria-hidden\`. \`type="button"\` por padrão. Use \`size="l"\` (44px) em toque.
        `,
      },
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ghost: Story = { name: "Sem contorno", args: { variant: "ghost" } };
export const Outline: Story = { name: "Contorno", args: { variant: "outline", icon: "close", label: "Fechar" } };

export const ComContador: Story = {
  name: "Com contador",
  args: { icon: "heart", label: "Salvos", badge: 0 },
};

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-end gap-4">
      <IconButton {...args} size="s" />
      <IconButton {...args} size="m" />
      <IconButton {...args} size="l" />
      <IconButton {...args} variant="outline" size="s" />
      <IconButton {...args} variant="outline" size="m" />
      <IconButton {...args} variant="outline" size="l" />
    </div>
  ),
};

export const Estados: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Desabilitado e com contador. Hover e pressionado não dá para forçar na story: passe o ponteiro ou mantenha o clique (no toque, mantenha o dedo) sobre um botão; o pressionado repete o hover da variante.",
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <IconButton icon="close" label="Fechar" disabled />
      <IconButton icon="close" label="Fechar" variant="outline" disabled />
      <IconButton icon="heart" label="Salvos" badge={3} />
      <IconButton icon="heart" label="Salvos" badge={150} />
    </div>
  ),
};

export const BarraDeTopo: Story = {
  name: "Barra de topo",
  render: () => (
    <div className="flex items-center gap-1">
      <IconButton icon="menu" label="Abrir menu" />
      <IconButton icon="search" label="Pesquisar" />
      <IconButton icon="user" label="Conta" />
      <IconButton icon="heart" label="Salvos" badge={0} />
    </div>
  ),
};

export const Playground: Story = { name: "Área de testes" };
