import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId } from "react";
import { FieldMessage, FormField } from "./FormField";
import { staticLabel } from "./field";

const meta = {
  title: "Formulário/FormField",
  component: FormField,
  subcomponents: { FieldMessage },
  tags: ["autodocs"],
  args: {
    label: "Número do DRT",
    helperText: "Registro profissional de artista, só números.",
    children: null,
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Invólucro que dá a um elemento nativo o rótulo estático (\`text-label\` 13/18, peso 400, \`text-content-low\`), a ajuda (\`text-label-s\` 12/16, \`text-content-mid\`) e o erro (\`text-label-s\` 12/16, \`text-danger-text\`) do sistema. A ajuda e o erro vêm do \`FieldMessage\`, a mesma peça usada por dentro de \`TextField\`, \`TextArea\`, \`Select\`, \`RadioGroup\` e \`ChipSelector\`.

**Quando usar.** Só com um elemento nativo rotulável (\`<input>\`, \`<select>\`, \`<textarea>\`) que não tem componente próprio no DS, e sempre com \`children\` como função.

**Quando não usar.** Com \`TextField\`, \`TextArea\`, \`Select\`, \`RadioGroup\`, \`ChipSelector\`, \`Checkbox\` ou \`Switch\`: eles já trazem rótulo, ajuda e erro (no \`ChipSelector\`, use \`helperText\` e \`error\`). Envolver um deles, ou passar um filho comum, deixa o rótulo e a ajuda soltos, sem \`aria-describedby\` no controle.

**Anatomia.** Rótulo · controle (filho) · ajuda **ou** erro (o erro substitui a ajuda).

**Acessibilidade.** \`children\` como função recebe \`id\`, \`aria-describedby\` e \`aria-invalid\` para espalhar no elemento nativo. O \`<label htmlFor>\` aponta para esse \`id\` (gerado com \`useId\` ou via \`controlId\`). Erro em \`role="alert"\`.
        `,
      },
    },
  },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

/*
 * Input nativo com o desenho dos campos de linha: linha de 1px em `line-field`; em foco, 2px em
 * `line`; com erro, `danger`. Um `<input>` não aceita `::after`, então aqui a própria borda passa
 * a 2px (com `border-box`, a altura de 40px não muda).
 */
const nativeInput = [
  "h-10 w-full border-0 border-b border-line-field bg-transparent text-body font-normal text-content",
  "focus:border-b-2 focus:border-line focus:outline-hidden aria-invalid:border-danger",
].join(" ");

export const ComInputNativo: Story = {
  name: "Com input nativo",
  render: (args) => (
    <div className="max-w-99.5">
      <FormField {...args}>
        {(control) => <input {...control} inputMode="numeric" className={nativeInput} />}
      </FormField>
    </div>
  ),
};

export const ComErro: Story = {
  name: "Com erro",
  args: { error: "DRT inválido. Confira o número do registro." },
  render: (args) => (
    <div className="max-w-99.5">
      <FormField {...args}>
        {(control) => (
          <input {...control} inputMode="numeric" defaultValue="1234" className={nativeInput} />
        )}
      </FormField>
    </div>
  ),
};

/** `FieldMessage` sozinho, ligado ao controle pelo `aria-describedby` que o próprio uso monta. */
function FieldMessageDemo({ label, helperText, error }: { label: string; helperText: string; error?: string }) {
  const id = useId();
  const helperId = `${id}-ajuda`;
  const errorId = `${id}-erro`;
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className={`${staticLabel} mb-2`}>
        {label}
      </label>
      <input
        id={id}
        aria-describedby={error ? errorId : helperId}
        aria-invalid={error ? true : undefined}
        defaultValue={error ? "GC10" : undefined}
        className={nativeInput}
      />
      <FieldMessage helperId={helperId} errorId={errorId} helperText={helperText} error={error} />
    </div>
  );
}

export const MensagemDoCampo: Story = {
  name: "FieldMessage",
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          "Ajuda ou erro abaixo de um controle. Só exibe: quem usa liga o `aria-describedby` do controle ao `helperId` ou ao `errorId` (o `FormField` e o `useFieldIds` fazem isso). Com erro, a mensagem substitui a ajuda.",
      },
    },
  },
  render: () => (
    <div className="flex max-w-99.5 flex-col gap-6">
      <FieldMessageDemo label="Código do casting" helperText="Está no convite enviado pela produtora." />
      <FieldMessageDemo
        label="Código do casting"
        helperText="Está no convite enviado pela produtora."
        error="Código expirado. Peça um novo à produtora."
      />
    </div>
  ),
};

export const Playground: Story = {
  name: "Área de testes",
  render: (args) => (
    <div className="max-w-99.5">
      <FormField {...args}>
        {(control) => <input {...control} className={nativeInput} />}
      </FormField>
    </div>
  ),
};
