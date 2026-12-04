import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Button } from "../../actions";
import { Stepper, type StepperStep } from "./Stepper";

const duasEtapas: StepperStep[] = [
  { id: "candidatura", label: "Candidatura" },
  { id: "video", label: "Vídeo de apresentação" },
];

const tresEtapas: StepperStep[] = [...duasEtapas, { id: "revisao", label: "Revisão" }];

const quatroEtapas: StepperStep[] = [
  { id: "candidatura", label: "Candidatura" },
  { id: "video", label: "Vídeo de apresentação" },
  { id: "fotos", label: "Fotos" },
  { id: "revisao", label: "Revisão" },
];

const oitoEtapas: StepperStep[] = [
  { id: "candidatura", label: "Candidatura" },
  { id: "perfil", label: "Perfil artístico" },
  { id: "medidas", label: "Medidas" },
  { id: "video", label: "Vídeo de apresentação" },
  { id: "fotos", label: "Fotos" },
  { id: "disponibilidade", label: "Disponibilidade" },
  { id: "documentos", label: "Documentos" },
  { id: "revisao", label: "Revisão" },
];

const meta = {
  title: "Navegação/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  args: { steps: duasEtapas, current: 0, ariaLabel: "Etapas", align: "center" },
  argTypes: {
    current: { control: { type: "number", min: 0 } },
    align: { control: "inline-radio", options: ["center", "start"] },
    mobileLayout: { control: "inline-radio", options: ["text", "circles"] },
    onStepSelect: { control: false },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Indicador de etapas de um fluxo em vários passos, só em texto numerado ("1. Candidatura"), em linha, com traço curto entre as etapas. Referência: barra superior da candidatura do Contra.

**Quando usar.** No topo de fluxos curtos (de 2 a 5 etapas), como a candidatura a um casting: candidatura, vídeo de apresentação, revisão.

**Quando não usar.** Para trocar de conteúdo sem ordem fixa: use \`Tabs\`. Para a posição na hierarquia de páginas: use \`Breadcrumbs\`. Para páginas de uma lista: use \`Pagination\`.

**Anatomia.** \`nav\` · \`ol\` · etapas ("N. Texto" em \`text-label\`, 13/18) · traço de 1×40px (\`w-10\`): até a etapa atual em Azul Tiffany (\`bg-brand\`), o que sai dela cheio até a metade, os demais em \`bg-line-subtle\`. Concluída: ✓ em \`text-brand-text\` + texto em \`text-content-mid\`. Atual: \`text-content\`, peso 500. Pendente: \`text-content-low\`. Abaixo de \`md\` só a etapa atual aparece: "Etapa 2 de 4 · Texto". Com \`mobileLayout="circles"\` (referência: Booking.com), abaixo de \`md\` aparecem todas as etapas em círculos de 28px ligados por traço de 1px: concluída e atual em Azul Tiffany, \`bg-brand\` com \`text-on-brand\` (concluída com ✓), pendente em \`bg-muted\` com o número em \`text-content-mid\`, a última com bandeira (\`ci-flag-1\`). Os traços seguem a mesma regra de cor do desktop.

**Etapas que não cabem.** A partir de \`md\`, se as etapas não cabem numa linha, aparece só uma janela delas, com "— …" no fim e "… —" no início quando há etapas escondidas desse lado. A janela começa na primeira etapa e anda para a direita conforme a atual avança: mostra sempre a atual e, se couber, a seguinte. As etapas escondidas seguem para o leitor de tela, e as concluídas escondidas não viram botão.

**Acessibilidade.** \`<nav aria-label="Etapas">\` com lista ordenada. A etapa atual tem \`aria-current="step"\`. Cada etapa é anunciada como "Etapa 1 de 3: Candidatura, concluída" (ou atual, pendente). A concluída leva um ✓, então o estado não depende só da cor (WCAG 1.4.1). Os traços são \`aria-hidden\`. Com \`onStepSelect\`, as etapas concluídas viram botões (alvo de 24px de altura, anel de foco do DS) a partir de \`md\`. Ao voltar por um deles, o foco passa para a etapa que virou atual, sem cair no body. Abaixo de \`md\` elas ficam só para o leitor de tela, então ofereça um "Voltar" na página. O × e o "Continuar" da barra são da página, não do componente.
        `,
      },
    },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = { name: "Padrão" };

export const TresEtapas: Story = {
  name: "Três etapas no meio do fluxo",
  args: { steps: tresEtapas, current: 1 },
};

export const ComVoltar: Story = {
  name: "Com voltar (onStepSelect)",
  args: { steps: tresEtapas, current: 2 },
  render: function Render(args) {
    const [current, setCurrent] = useState(args.current);
    const last = args.steps.length - 1;
    return (
      <div className="flex flex-col items-center gap-6">
        <Stepper {...args} current={current} onStepSelect={setCurrent} />
        <Button
          size="s"
          aria-disabled={current >= last || undefined}
          onClick={() => setCurrent((n) => Math.min(n + 1, last))}
        >
          Continuar
        </Button>
      </div>
    );
  },
};

export const MuitasEtapas: Story = {
  name: "Muitas etapas (a linha anda)",
  args: { steps: oitoEtapas, current: 0 },
  render: function Render(args) {
    const [current, setCurrent] = useState(args.current);
    const last = args.steps.length - 1;
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <Stepper {...args} current={current} onStepSelect={setCurrent} />
        <div className="flex gap-3">
          <Button
            size="s"
            variant="secondary"
            aria-disabled={current <= 0 || undefined}
            onClick={() => setCurrent((n) => Math.max(n - 1, 0))}
          >
            Voltar
          </Button>
          <Button
            size="s"
            aria-disabled={current >= last || undefined}
            onClick={() => setCurrent((n) => Math.min(n + 1, last))}
          >
            Continuar
          </Button>
        </div>
      </div>
    );
  },
};

export const Mobile: Story = {
  args: { steps: quatroEtapas, current: 1 },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const Mobile2: Story = {
  name: "Mobile 2",
  args: { steps: quatroEtapas, current: 1, mobileLayout: "circles" },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const Playground: Story = { name: "Área de testes", args: { steps: tresEtapas, current: 1 } };
