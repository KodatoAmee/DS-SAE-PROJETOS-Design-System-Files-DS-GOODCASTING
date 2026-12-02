import type { Meta, StoryObj } from "@storybook/react-vite";
import { MediaPlaceholder } from "../MediaPlaceholder";
import { TalentCard } from "../TalentCard";
import { Carousel } from "./Carousel";

const nomes = [
  "Ana Beatriz Souza",
  "Lucas Andrade",
  "Mariana Costa",
  "Rafael Nogueira",
  "Juliana Ribeiro",
  "Thiago Martins",
  "Camila Ferreira",
  "Pedro Henrique Lima",
];

const meta = {
  title: "Conteúdo/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  args: { label: "Talentos sugeridos", heading: "Talentos sugeridos" },
  argTypes: {
    itemSize: { control: "inline-radio", options: ["default", "full"] },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Faixa horizontal de mídia ou cartões com \`scroll-snap\`. Itens de 216px, espaço de 10px. Botões Anterior/Próximo e indicador "1 / N".

**Quando usar.** Castings recomendados, talentos sugeridos para um personagem, book de fotos do talento (\`itemSize="full"\`).

**Quando não usar.** Para listar todos os resultados use \`CardGrid\`: esconder itens fora da tela prejudica a comparação. Não use rotação automática.

**Anatomia.** Cabeçalho (título opcional · indicador · Anterior · Próximo, botões 32×32 \`rounded-control\`) · faixa rolável · itens (\`w-54\`, 216px).

**Acessibilidade.** \`<section aria-roledescription="carrossel">\` com \`aria-label\` obrigatório. Dois níveis dentro dele: a faixa rolável é focável (\`tabIndex={0}\`, para rolar pelo teclado) e tem nome próprio, \`role="group"\` com \`aria-label\` "Itens de" seguido do \`label\` (ex.: "Itens de Talentos sugeridos"); não é \`region\`, porque o \`<section>\` já é o marco. Cada item é \`role="group"\` com \`aria-roledescription="slide"\` e rótulo "x de N", anunciado como "slide, 2 de 8". Com o foco dentro do carrossel: ← / → movem um item, Home/End vão ao início/fim. Os botões usam \`aria-disabled\` nas pontas para não perder o foco. O indicador é região \`aria-live="polite"\` ("Item 2 de 8"). \`prefers-reduced-motion\` desliga a rolagem suave.
        `,
      },
    },
  },
  render: (args) => (
    <Carousel {...args}>
      {nomes.map((nome, i) => (
        <TalentCard key={nome} name={nome} href="#" age={22 + i} location="São Paulo" match={i === 0 ? 95 : undefined} />
      ))}
    </Carousel>
  ),
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Talentos: Story = {};

export const SoMidia: Story = {
  name: "Só mídia",
  args: { label: "Galeria", heading: undefined },
  render: (args) => (
    <Carousel {...args}>
      {Array.from({ length: 10 }, (_, i) => (
        <MediaPlaceholder key={i} aspect="3/4" label={`Mídia ${i + 1}`} />
      ))}
    </Carousel>
  ),
};

export const LarguraTotal: Story = {
  name: "Largura total",
  args: { label: "Book do talento", heading: undefined, itemSize: "full" },
  render: (args) => (
    <div className="max-w-105">
      <Carousel {...args}>
        {Array.from({ length: 5 }, (_, i) => (
          <MediaPlaceholder key={i} aspect="3/4" label={`Foto ${i + 1}`} />
        ))}
      </Carousel>
    </div>
  ),
};

export const SemControles: Story = { name: "Sem controles", args: { showControls: false } };

export const Playground: Story = { name: "Área de testes" };
