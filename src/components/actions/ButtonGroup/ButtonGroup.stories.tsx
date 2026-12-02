import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button";
import { ButtonGroup } from "./ButtonGroup";

const meta = {
  title: "Ações/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
  args: { "aria-label": "Ações do casting" },
  argTypes: {
    orientation: { control: "inline-radio", options: ["horizontal", "vertical"] },
    attached: { control: "boolean" },
    fullWidth: { control: "boolean" },
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="secondary">Cancelar</Button>
      <Button variant="secondary">Salvar</Button>
      <Button>Adicionar</Button>
    </ButtonGroup>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Contêiner que alinha botões relacionados lado a lado ou empilhados. Com \`attached\` os botões ficam a 4px um do outro, formando um bloco compacto.

**Quando usar.** Pares de ação (Cancelar / Confirmar) e conjuntos de opções equivalentes. \`vertical\` em gavetas e telas estreitas; \`fullWidth\` para ocupar a largura do contêiner.

**Quando não usar.** Para escolher uma opção entre várias com estado, use \`ViewSelector\` ou um grupo de rádio. Para navegação, use links. Para quantidade, use \`NumberStepper\`. Não agrupe ações sem relação entre si.

**Anatomia.** Contêiner \`role="group"\` · filhos \`Button\` / \`IconButton\` (vão de 8px, ou 4px em \`attached\`).

**Acessibilidade.** \`role="group"\`; passe \`aria-label\` (ou \`aria-labelledby\`) para nomear o conjunto. A ordem de Tab segue a ordem visual. Em \`attached\` o botão em hover/foco sobe de camada para o anel de foco não ficar coberto.
        `,
      },
    },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};
export const Vertical: Story = { args: { orientation: "vertical" } };
export const Colado: Story = { args: { attached: true } };
export const ColadoVertical: Story = { name: "Colado vertical", args: { attached: true, orientation: "vertical" } };

export const LarguraTotal: Story = {
  name: "Largura total",
  args: { fullWidth: true },
  render: (args) => (
    <div className="max-w-99.5">
      <ButtonGroup {...args}>
        <Button variant="secondary">Cancelar</Button>
        <Button>Confirmar</Button>
      </ButtonGroup>
    </div>
  ),
};

export const Playground: Story = { name: "Área de testes" };
