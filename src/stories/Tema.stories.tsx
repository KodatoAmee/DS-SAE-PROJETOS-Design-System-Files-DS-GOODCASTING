import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId, useState, type ReactNode } from "react";
import { Button } from "../components/actions/Button";
import { Drawer } from "../components/content/Drawer";
import { Modal } from "../components/content/Modal";
import { ToastProvider, useToast } from "../components/content/Toast";
import { MenuDrawer, type MenuDrawerSection } from "../components/nav/MenuDrawer";

type Theme = "light" | "dark";

const NOME: Record<Theme, string> = { light: "clara", dark: "escura" };

const sections: MenuDrawerSection[] = [
  {
    id: "castings",
    label: "Castings",
    items: [
      { label: "Novos", href: "#" },
      { label: "Publicidade", href: "#", current: true },
      { label: "Cinema", href: "#" },
      { label: "Moda", href: "#" },
    ],
  },
  {
    id: "talentos",
    label: "Talentos",
    items: [
      { label: "Atores e atrizes", href: "#" },
      { label: "Modelos", href: "#" },
    ],
  },
];

const meta = {
  title: "Fundações/Tema",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
**Tema da página.** O tema vai no \`<html>\` (\`data-theme="light"\` ou \`"dark"\`). Os tokens semânticos (\`base\`, \`surface\`, \`content\`, \`overlay\`…) e o \`color-scheme\` saem do \`[data-theme]\` mais próximo.

**Ilha de tema.** Um bloco com \`data-theme\` próprio (\`<div data-theme="dark">\` numa página clara, ou o inverso) troca o tema só ali dentro. Modal, Drawer, MenuDrawer e Toast vão por portal para o \`<body>\`, fora da ilha. Modal, Drawer e MenuDrawer seguem a ilha: cada um lê o \`data-theme\` do ancestral mais próximo do lugar onde está na árvore (\`usePortalTheme\`, em \`src/lib/overlay.ts\`) e o repete na raiz do portal. Aberto numa ilha escura, o diálogo sai escuro (painel preto, texto branco, véu \`overlay\` do escuro); numa ilha clara, sai claro. O Toast é a exceção: flutua sobre a página, sem backdrop, e por isso segue o tema da página (\`data-theme\` do \`<html>\`, depois do \`<body>\`, depois do ancestral temático mais externo); só usa o da ilha quando a página não tem tema.

**\`container\`.** Os quatro aceitam \`container\` para mudar onde o portal é montado. Isso não muda o tema: Modal, Drawer e MenuDrawer seguem a ilha onde o componente está, e o Toast segue a página, não o contêiner.

**Como testar.** Abra cada sobreposição nas duas ilhas e troque o tema na barra: a ilha do mesmo tema da página e a do tema oposto se comportam igual. Foco preso (Tab e Shift+Tab), Escape, devolução do foco ao botão e trava de scroll valem nos dois temas.
        `,
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function ToastButton({ nome }: { nome: string }) {
  const { toast } = useToast();
  return (
    <Button
      size="s"
      variant="secondary"
      onClick={() =>
        toast({ message: `Mensagem da ilha ${nome}.`, action: { label: "Desfazer", onClick: () => {} } })
      }
    >
      Mostrar Toast
    </Button>
  );
}

function Ilha({
  theme,
  position,
  children,
}: {
  theme: Theme;
  position: "bottom-left" | "bottom-right";
  children: ReactNode;
}) {
  const titleId = useId();
  const nome = NOME[theme];
  return (
    <section
      data-theme={theme}
      aria-labelledby={titleId}
      className="flex flex-col gap-4 rounded-lg border border-line-subtle bg-base p-6 text-content"
    >
      <ToastProvider position={position} label={`Notificações da ilha ${nome}`}>
        <header>
          <h2 id={titleId} className="text-title-s font-semibold">
            Ilha {nome}
          </h2>
          <p className="pt-1 text-body font-normal text-content-mid">
            <code>{`data-theme="${theme}"`}</code> neste bloco. Modal, Drawer e MenuDrawer abertos daqui saem no tema {nome}; o Toast sai no tema da página.
          </p>
        </header>
        {children}
      </ToastProvider>
    </section>
  );
}

function Sobreposicoes({ theme }: { theme: Theme }) {
  const nome = NOME[theme];
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [menu, setMenu] = useState(false);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button size="s" onClick={() => setModal(true)} aria-haspopup="dialog">
          Abrir Modal
        </Button>
        <Button size="s" variant="secondary" onClick={() => setDrawer(true)} aria-haspopup="dialog">
          Abrir Drawer
        </Button>
        <Button size="s" variant="secondary" onClick={() => setMenu(true)} aria-expanded={menu}>
          Abrir MenuDrawer
        </Button>
        <ToastButton nome={nome} />
      </div>

      <Modal
        open={modal}
        onOpenChange={setModal}
        title={`Modal da ilha ${nome}`}
        description="Montado no body, com o tema da ilha."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(false)}>
              Cancelar
            </Button>
            <Button onClick={() => setModal(false)}>Confirmar</Button>
          </>
        }
      >
        Painel <code>surface</code>, texto <code>content</code> e véu <code>overlay</code> do tema {nome}.
      </Modal>

      <Drawer
        open={drawer}
        onOpenChange={setDrawer}
        title={`Drawer da ilha ${nome}`}
        description="Montado no body, com o tema da ilha."
        footer={<Button onClick={() => setDrawer(false)}>Aplicar</Button>}
      >
        Painel <code>surface</code>, texto <code>content</code> e véu <code>overlay</code> do tema {nome}.
      </Drawer>

      <MenuDrawer
        open={menu}
        onOpenChange={setMenu}
        sections={sections}
        footer={
          <p className="text-label-s font-normal text-content-low">Rodapé na largura toda · tema {nome}</p>
        }
      />
    </>
  );
}

export const IlhaDeTema: Story = {
  name: "Ilha de tema",
  parameters: {
    docs: {
      description: {
        story:
          "Uma ilha clara e uma escura lado a lado: com qualquer tema na barra, uma delas é a oposta da página. Os Toasts da ilha clara saem à esquerda; os da escura, à direita.",
      },
    },
  },
  render: () => (
    <div className="grid gap-6 md:grid-cols-2">
      <Ilha theme="light" position="bottom-left">
        <Sobreposicoes theme="light" />
      </Ilha>
      <Ilha theme="dark" position="bottom-right">
        <Sobreposicoes theme="dark" />
      </Ilha>
    </div>
  ),
};

function Pilha({ theme }: { theme: Theme }) {
  const nome = NOME[theme];
  const [menu, setMenu] = useState(false);
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        <Button size="s" onClick={() => setMenu(true)} aria-expanded={menu}>
          Abrir MenuDrawer
        </Button>
      </div>
      <MenuDrawer
        open={menu}
        onOpenChange={setMenu}
        sections={sections}
        footer={
          <>
            <Button size="s" variant="secondary" onClick={() => setModal(true)} aria-haspopup="dialog">
              Abrir Modal
            </Button>
            {/* Declarado dentro do MenuDrawer: a âncora fica no portal dele e herda o tema da ilha. */}
            <Modal
              open={modal}
              onOpenChange={setModal}
              title={`Modal sobre o menu (ilha ${nome})`}
              footer={<Button onClick={() => setModal(false)}>Fechar</Button>}
            >
              <div className="flex flex-col items-start gap-4">
                <p>Escape fecha só a sobreposição do topo.</p>
                <Button size="s" variant="secondary" onClick={() => setDrawer(true)} aria-haspopup="dialog">
                  Abrir Drawer
                </Button>
                <Drawer
                  open={drawer}
                  onOpenChange={setDrawer}
                  title={`Drawer sobre o Modal (ilha ${nome})`}
                  footer={<Button onClick={() => setDrawer(false)}>Voltar</Button>}
                >
                  Terceiro nível da pilha: MenuDrawer, Modal, Drawer.
                </Drawer>
              </div>
            </Modal>
          </>
        }
      />
    </>
  );
}

export const PilhaAninhada: Story = {
  name: "Pilha aninhada em ilha",
  parameters: {
    docs: {
      description: {
        story:
          "Ilha no tema oposto ao da barra. MenuDrawer › Modal (no rodapé do menu) › Drawer (dentro do Modal): as três saem no tema da ilha, só a do topo reage a Escape e Tab, e o foco volta para quem abriu cada uma.",
      },
    },
  },
  render: (_args, { globals }) => {
    const theme: Theme = globals.theme === "dark" ? "light" : "dark";
    return (
      <Ilha theme={theme} position="bottom-left">
        <Pilha theme={theme} />
      </Ilha>
    );
  },
};
