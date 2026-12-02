import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatusBadge, candidacyStatus, type CandidacyStatus, type StatusTone } from "./StatusBadge";

/**
 * Só as chaves de status de `candidacyStatus`. No Storybook, o react-docgen-typescript injeta `displayName` e
 * `__docgenInfo` no objeto (exportado do módulo do componente), e `Object.keys` os levaria ao select e à vitrine.
 */
const statusKeys = Object.entries(candidacyStatus)
  .filter(([, v]) => typeof v === "object" && v !== null && "label" in v && "tone" in v)
  .map(([k]) => k as CandidacyStatus);

const meta = {
  title: "Conteúdo/StatusBadge",
  component: StatusBadge,
  tags: ["autodocs"],
  args: { status: "analise" },
  argTypes: {
    status: { control: "select", options: statusKeys },
    tone: { control: "select", options: ["neutral", "brand", "info", "success", "warning", "danger"] },
    dot: { control: "boolean" },
    children: { control: "text" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Pílula de estado com ponto de cor. O atalho \`status\` cobre os estados de candidatura do app.

**Quando usar.** Estado da candidatura no \`CastingCard\`, estado do casting (aberto, encerrado) e do perfil (verificado, incompleto).

**Quando não usar.** Para categorias ou habilidades (use \`Tag\`) ou filtros clicáveis (use \`ChipSelector\`).

**Anatomia.** Pílula \`rounded-full\` com contorno 1px na cor do tom · ponto \`size-1.5\` (6px, decorativo) · texto \`text-label-s\` (12/16) \`font-medium\`.

**Acessibilidade.** O texto carrega o significado; a cor é reforço (WCAG 1.4.1). Textos de tom com contraste AA.
        `,
      },
    },
  },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = { name: "Padrão" };

export const Candidatura: Story = {
  name: "Estados de candidatura",
  render: () => (
    <div className="flex flex-wrap gap-2">
      {statusKeys.map((s) => (
        <StatusBadge key={s} status={s} />
      ))}
    </div>
  ),
};

/** Rótulo em PT-BR de cada tom, só para esta vitrine (o valor da prop segue em inglês). */
const toneLabel: Record<StatusTone, string> = {
  neutral: "Neutro",
  brand: "Marca",
  info: "Informação",
  success: "Sucesso",
  warning: "Atenção",
  danger: "Erro",
};

export const Tons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(toneLabel) as StatusTone[]).map((t) => (
        <StatusBadge key={t} tone={t}>
          {toneLabel[t]}
        </StatusBadge>
      ))}
    </div>
  ),
};

/** `tone` e `children` sobrepõem o tom e o texto do `status`. */
export const Playground: Story = { name: "Área de testes" };
