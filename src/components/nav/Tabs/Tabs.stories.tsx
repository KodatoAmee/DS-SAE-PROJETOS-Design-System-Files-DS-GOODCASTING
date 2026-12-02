import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Tabs, type TabsItem } from "./Tabs";

const panel = (text: string) => <p className="max-w-prose text-body font-normal">{text}</p>;

const items: TabsItem[] = [
  { id: "sobre", label: "Sobre", content: panel("Campanha nacional de cosméticos para TV e redes sociais.") },
  { id: "personagens", label: "Personagens", content: panel("Mãe, 30 a 45 anos; pai, 35 a 50; criança, 6 a 9.") },
  { id: "agenda", label: "Agenda", content: panel("Testes em 3 de março. Gravação de 12 a 14 de março.") },
  { id: "cache", label: "Cachê", content: panel("R$ 2.500 por diária, pagos em até 30 dias.") },
];

const meta = {
  title: "Navegação/Tabs",
  component: Tabs,
  tags: ["autodocs"],
  args: { items, label: "Categorias", orientation: "horizontal", activation: "automatic" },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    activation: { control: "inline-radio", options: ["automatic", "manual"] },
    items: { control: false },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Abas de texto em \`text-action\` (15px/20), peso 400 (\`font-normal\`). A selecionada ganha peso 500 (\`font-medium\`) e, na horizontal, sublinhado de 1px; na vertical, uma linha de 1px (\`line\`) sob a aba que corre até a borda do painel. Desabilitada em \`content-disabled\`. Sem caixas, sem fundo.

**Quando usar.** Alternar entre visões irmãs do mesmo contexto: categorias no menu (vertical), Sobre/Personagens/Candidatos no casting (horizontal).

**Quando não usar.** Para navegar entre páginas use links (\`Breadcrumbs\`, \`Header\`). Para filtrar uma lista com múltipla escolha, use filtros/checkbox.

**Anatomia.** \`tablist\` · \`tab\` (rótulo) · \`tabpanel\` (\`content\` opcional; sem ele as abas funcionam só como seletor).

**Acessibilidade.** Padrão WAI-ARIA *Tabs*: \`role="tablist"\` com \`aria-orientation\`, \`role="tab"\` com \`aria-selected\` e \`aria-controls\`, \`role="tabpanel"\` com \`aria-labelledby\`. Tabindex itinerante: só a aba selecionada entra na ordem de Tab. Setas ←/→ (horizontal) ou ↑/↓ (vertical), Home e End; abas desabilitadas são puladas. \`activation="manual"\` move só o foco e seleciona com Enter/Espaço. Controlado (\`value\` + \`onValueChange\`) ou não (\`defaultValue\`).
        `,
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Vertical: Story = {
  args: { orientation: "vertical" },
};

export const Estados: Story = {
  args: {
    defaultValue: "personagens",
    items: [items[0], items[1], { ...items[2], disabled: true }, items[3]],
  },
};

export const ApenasSeletor: Story = {
  name: "Só seletor (sem painéis)",
  args: { items: items.map(({ id, label }) => ({ id, label })) },
};

export const AtivacaoManual: Story = {
  name: "Ativação manual",
  args: { activation: "manual" },
};

function Controlado() {
  const [value, setValue] = useState("personagens");
  return (
    <div className="flex flex-col gap-6">
      <Tabs items={items} label="Categorias" value={value} onValueChange={setValue} />
      <p className="text-label text-content-low">Selecionada: {value}</p>
    </div>
  );
}

export const Controlada: Story = {
  render: () => <Controlado />,
};

export const Playground: Story = { name: "Área de testes" };
