import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";
import { TalentCard } from "./TalentCard";

const meta = {
  title: "Conteúdo/TalentCard",
  component: TalentCard,
  tags: ["autodocs"],
  args: {
    name: "Ana Ribeiro",
    href: "#",
    age: 28,
    location: "Rio de Janeiro",
    skills: ["Atriz", "Modelo", "Inglês fluente", "Dança"],
  },
  argTypes: {
    match: { control: { type: "range", min: 0, max: 100, step: 1 } },
    verified: { control: "boolean" },
    saved: { control: "boolean" },
    nameAs: { control: "inline-radio", options: ["h2", "h3", "h4", "p"] },
  },
  decorators: [
    (Story) => (
      <div className="max-w-[240px]">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Cartão de talento: foto 3:4, nome artístico, idade · cidade e até 3 perfis (o resto vira "+N").

**Quando usar.** Em \`CardGrid kind="talents"\`, na busca e na shortlist do diretor de casting, e nos candidatos de um personagem.

**Quando não usar.** Para o perfil completo (monte a página) ou para listar castings (use \`CastingCard\`).

**Anatomia.** Sem moldura · foto 3:4 (\`MediaPlaceholder\` ou nó próprio) com \`rounded-md\` (10px) nos 4 cantos e pílula Tiffany de compatibilidade opcional · nome + selo de verificado · metadados · perfis (\`Tag\`) · coração opcional.

**Acessibilidade.** \`<article>\` rotulado pelo nome. Link único estendido sobre o cartão. O coração fica fora do link, com nome fixo "Favoritar <nome>" e o estado só em \`aria-pressed\` (o nome não muda quando favorita: nome e estado trocando juntos confundem o leitor de tela). Favoritado, o coração tem miolo Azul Tiffany (\`brand\`) e contorno \`brand-text\` (\`#057571\` no claro, porque o Tiffany sozinho some no branco); no escuro \`brand-text\` é o próprio Tiffany, então o coração fica Tiffany sólido de propósito (12,67:1 contra o fundo \`base/90\`). O anel de foco do coração é de dois tons, halo \`base\` de 2px com contorno \`brand-text\` por fora, e por isso aparece sobre qualquer foto. Foto com \`alt=""\`: o nome já a descreve. Selo de verificado com nome acessível "Perfil verificado".
        `,
      },
    },
  },
} satisfies Meta<typeof TalentCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = { name: "Padrão" };

export const Compatibilidade: Story = {
  name: "Com compatibilidade",
  args: { match: 92, verified: true },
};

/** Nome longo em cartão estreito: quebra linha (sem reticências) e o selo de verificado fica na 1ª linha. */
export const NomeLongo: Story = {
  name: "Nome longo",
  args: { name: "Maria Eduarda Albuquerque Cavalcanti de Souza", verified: true },
};

export const Favoritar: Story = {
  name: "Favoritar (interativo)",
  args: { onSavedChange: fn() },
  render: (args) => {
    const [saved, setSaved] = useState(false);
    return <TalentCard {...args} saved={saved} onSavedChange={(v) => { setSaved(v); args.onSavedChange?.(v); }} />;
  },
};

/** Com compatibilidade, selo e coração. O coração aparece porque `onSavedChange` está ligado; o estado favoritado muda pelo controle `saved`. */
export const Playground: Story = {
  name: "Área de testes",
  args: { match: 92, verified: true, onSavedChange: fn() },
};
