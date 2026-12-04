import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon, circumIconNames, iconNames, type IconName } from "./Icon";

/** Logos de marca que estão em `iconNames`: contados à parte dos semânticos na descrição. */
const logosDeMarca: readonly IconName[] = ["facebook", "instagram", "tiktok", "google", "apple"];
const totalSemanticos = iconNames.filter((n) => !logosDeMarca.includes(n)).length;

const meta = {
  title: "Conteúdo/Icon",
  component: Icon,
  tags: ["autodocs"],
  args: { name: "search", size: 20 },
  argTypes: {
    name: { control: "select", options: [...iconNames, ...circumIconNames] },
    size: { control: { type: "number", min: 12, max: 64, step: 2 } },
    label: { control: "text" },
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**O que é.** Ícone de traço fino do React Icons: Circum Icons (\`react-icons/ci\`) e, onde ele não tem par sem moldura, Phosphor Light (\`react-icons/pi\`). ${totalSemanticos} nomes semânticos do DS (\`search\`, \`close\`, \`chevron-down\`…), ${logosDeMarca.length} logos de marca (${logosDeMarca.map((n) => `\`${n}\``).join(", ")}), também do Phosphor Light, e os ${circumIconNames.length} do Circum Icons com prefixo \`ci-\` (ex.: \`ci-bag-1\`).

**Quando usar.** Reforçar um rótulo (ícone ao lado do texto), compor botões e campos, marcar metadados (data, local, horário). Nos componentes do DS use os nomes semânticos; \`ci-…\` só para o que o conjunto semântico não cobre.

**Quando não usar.** Não é botão: para ação só com ícone use \`IconButton\`. Não substitui o logotipo nem o monograma (use \`Logo\` e \`Monogram\`). Não use ícone como único sinal de estado (erro, sucesso) sem texto ao lado. Logos de marca só em login social e links de redes, sempre monocromáticos, na cor do texto: nunca com as cores das marcas.

**Anatomia.** Um \`<svg>\` quadrado de \`size\` px (20 por padrão), traço fino, cor herdada do texto (\`currentColor\`): pinte com \`text-*\` no pai ou em \`className\`. Não encolhe em linha flexível (\`shrink-0\`).

**Acessibilidade.** Sem \`label\` o ícone é decorativo: sai com \`aria-hidden\` e o leitor de tela o ignora; use quando o texto ao lado já diz o que é. Com \`label\` vira \`role="img"\` com \`aria-label\`: use quando o ícone é o único rótulo fora de um controle. Dentro de botão o nome vai no botão (\`label\` do \`IconButton\`), não no ícone. Sempre \`focusable="false"\`. Ícone que informa sozinho precisa de 3:1 com o fundo: use \`text-content\` ou \`text-content-mid\`. \`text-content-disabled\` também passa 3:1 (3,41:1 no claro, 3,94:1 no escuro), mas é a cor do estado desabilitado: use-a só em ícone de controle desabilitado, nunca para atenuar um ícone ativo, que seria lido como indisponível.
        `,
      },
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Semanticos: Story = {
  name: "Ícones semânticos",
  render: (args) => (
    <ul className="grid grid-cols-3 gap-6 text-content md:grid-cols-6">
      {iconNames.map((n) => (
        <li key={n} className="flex flex-col items-center gap-2 border border-line-subtle py-6">
          <Icon name={n} size={args.size} />
          <span className="text-caption text-content-mid">{n}</span>
        </li>
      ))}
    </ul>
  ),
};

export const Tamanhos: Story = {
  render: (args) => (
    <div className="flex items-end gap-6 text-content">
      {[16, 20, 24, 32].map((s) => (
        <div key={s} className="flex flex-col items-center gap-2">
          <Icon name={args.name} size={s} />
          <span className="text-caption text-content-mid">{s}px</span>
        </div>
      ))}
    </div>
  ),
};

export const ComRotulo: Story = {
  name: "Decorativo × com rótulo",
  render: () => (
    <div className="flex flex-col gap-4 text-body text-content">
      <p className="flex items-center gap-2">
        <Icon name="calendar" />
        12 a 14 de março
      </p>
      <p className="flex items-center gap-2">
        <Icon name="star" label="Destaque" />
        Campanha de verão
      </p>
    </div>
  ),
};

export const Playground: Story = { name: "Área de testes" };
