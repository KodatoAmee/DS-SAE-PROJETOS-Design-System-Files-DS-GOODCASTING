import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ViewSelector } from "../../actions";
import { CastingCard } from "../CastingCard";
import { TalentCard } from "../TalentCard";
import { CardGrid, type CardGridProps, type CardGridView } from "./CardGrid";

const talents = [
  { name: "Ana Ribeiro", age: 28, location: "Rio de Janeiro", skills: ["Atriz", "Modelo"] },
  { name: "Bruno Costa", age: 34, location: "São Paulo", skills: ["Ator", "Locução"] },
  { name: "Carla Mendes", age: 22, location: "Belo Horizonte", skills: ["Dança", "Modelo"] },
  { name: "Diego Alves", age: 41, location: "Curitiba", skills: ["Ator"] },
  { name: "Eva Martins", age: 19, location: "Recife", skills: ["Modelo", "Influencer"] },
  { name: "Filipe Rocha", age: 30, location: "São Paulo", skills: ["Ator", "Canto"] },
];

const castings = [
  { title: "Campanha de verão — cosméticos", category: "Publicidade", location: "São Paulo", fee: 2500 },
  { title: "Longa-metragem: elenco de apoio", category: "Cinema", location: "Rio de Janeiro", fee: 8000 },
  { title: "Desfile semana de moda", category: "Moda", location: "São Paulo", fee: 1200 },
];

/** Grade com os cartões do tipo pedido: talentos (`TalentCard`) ou castings (`CastingCard`). */
function renderGrid({ kind = "castings", ...args }: CardGridProps) {
  return (
    <CardGrid kind={kind} aria-label={kind === "talents" ? "Talentos" : "Castings"} {...args}>
      {kind === "talents"
        ? talents.map((t) => <TalentCard key={t.name} href="#" {...t} />)
        : castings.map((c) => (
            <CastingCard
              key={c.title}
              href="#"
              title={c.title}
              category={c.category}
              location={c.location}
              roles={2}
              deadline={{ text: "Encerra em 5 dias" }}
              fee={{ amount: c.fee, upTo: true }}
            />
          ))}
    </CardGrid>
  );
}

const meta = {
  title: "Conteúdo/CardGrid",
  component: CardGrid,
  tags: ["autodocs"],
  args: { kind: "castings", view: 2 },
  argTypes: {
    kind: { control: "inline-radio", options: ["castings", "talents"] },
    view: { control: "inline-radio", options: [1, 2, 3] },
    children: { control: false },
  },
  render: renderGrid,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Grade responsiva de cartões, em lista semântica (\`<ul>\`/\`<li>\`). Dois tipos: \`castings\` (cartões largos, 1–3 colunas) e \`talents\` (retratos, 2–6 colunas). Três densidades com \`view\`.

**Quando usar.** Timeline e busca de castings; busca, shortlist e candidatos de talentos. Combine com \`ViewSelector\` para trocar a densidade.

**Quando não usar.** Para uma fila horizontal curta (use \`Carousel\`). Para cartões de tipos misturados ou conteúdo que não é cartão, monte a grade na página.

**Anatomia.** \`<ul>\` com \`grid\`, sem marcador nem recuo (\`list-none p-0\`) · um \`<li>\` por filho (\`flex min-w-0\`; o cartão ocupa a célula e encolhe com a coluna) · colunas e espaços por \`kind\` × \`view\` (breakpoints \`md\` 768px e \`lg\` 1024px):
- \`castings\` 1: 1 coluna, espaço 16px.
- \`castings\` 2 (padrão): 1 coluna, 2 a partir do \`md\`; espaço 16px, 24px a partir do \`lg\`.
- \`castings\` 3: 1 coluna, 2 no \`md\`, 3 no \`lg\`; espaço 16px, 24px a partir do \`lg\`.
- \`talents\` 1: 2 colunas, 3 no \`md\`, 4 no \`lg\`; espaço 12px entre colunas e 24px entre linhas.
- \`talents\` 2: 2 colunas, 4 no \`md\`, 5 no \`lg\`; espaço 12px entre colunas e 24px entre linhas.
- \`talents\` 3: 3 colunas, 5 no \`md\`, 6 no \`lg\`; espaço 8px entre colunas e 16px entre linhas.

Em \`castings\`, \`view\` só muda a grade a partir do \`md\`: abaixo dele, as três densidades dão 1 coluna. Esconda o \`ViewSelector\` abaixo do \`md\` (\`hidden md:inline-flex\`), como no padrão Timeline de castings. Em \`talents\`, abaixo do \`md\`, 1 e 2 dão 2 colunas e 3 dá 3.

**Acessibilidade.** A lista anuncia o total de itens. Cada filho é embrulhado em \`<li>\` (um \`<li>\` passado como filho é mantido). Dê \`aria-label\` à lista ("Talentos", "Castings") quando houver mais de uma na página. A 320px não há rolagem horizontal: o cartão encolhe com a coluna (WCAG 1.4.10).
        `,
      },
    },
  },
} satisfies Meta<typeof CardGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Talentos: Story = {
  args: { kind: "talents" },
  render: (args) => {
    const [view, setView] = useState<CardGridView>(2);
    return (
      <div className="space-y-6">
        <ViewSelector options={[1, 2, 3]} value={view} onValueChange={(v) => setView(v as CardGridView)} />
        {renderGrid({ ...args, view })}
      </div>
    );
  },
};

export const Castings: Story = {
  args: { kind: "castings", view: 3 },
};

export const Playground: Story = { name: "Área de testes" };
