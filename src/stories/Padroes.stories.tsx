import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId, useState } from "react";
import { Monogram } from "../components/brand";
import {
  Accordion,
  AccordionItem,
  Banner,
  Breadcrumbs,
  Button,
  CardGrid,
  CastingCard,
  ChipSelector,
  Divider,
  Drawer,
  FeeLabel,
  Footer,
  Header,
  Link,
  MediaPlaceholder,
  MenuDrawer,
  NumberStepper,
  SkipLink,
  StatusBadge,
  Tabs,
  TalentCard,
  TextArea,
  TextField,
  ViewSelector,
  type CandidacyStatus,
  type CardGridView,
} from "../index";

const meta = {
  title: "Padrões/Telas",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Telas da Good Casting compostas só com componentes do DS. Referência de composição: nomes, valores e castings são fictícios.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

const sections = [
  {
    id: "castings",
    label: "Castings",
    items: ["Todos", "Publicidade", "Cinema", "Televisão", "Moda", "Teatro"].map((l) => ({ label: l, href: "#" })),
  },
  {
    id: "perfil",
    label: "Meu perfil",
    items: ["Dados pessoais", "Book de fotos", "Vídeos", "Agências"].map((l) => ({ label: l, href: "#" })),
  },
  {
    id: "ajuda",
    label: "Ajuda",
    items: ["Perguntas frequentes", "Contato"].map((l) => ({ label: l, href: "#" })),
  },
];

const castings: {
  title: string;
  category: string;
  location: string;
  roles: number;
  slots: number;
  deadline: { text: string; urgent?: boolean };
  fee: number | "a-definir";
  status?: CandidacyStatus;
  expired?: boolean;
  /** Rótulo do `MediaPlaceholder` da capa (sem foto: D-17). */
  cover?: string;
}[] = [
  { title: "Campanha de verão — marca de cosméticos", category: "Publicidade", location: "São Paulo", roles: 3, slots: 6, deadline: { text: "Encerra em 5 dias" }, fee: 2500, status: "analise", cover: "Capa da campanha" },
  { title: "Longa-metragem: elenco de apoio", category: "Cinema", location: "Rio de Janeiro", roles: 8, slots: 12, deadline: { text: "Encerra hoje às 18h", urgent: true }, fee: 8000 },
  { title: "Desfile da semana de moda", category: "Moda", location: "São Paulo", roles: 1, slots: 20, deadline: { text: "Encerra em 12 dias" }, fee: 1200, status: "selecionado" },
  { title: "Série de TV: participação especial", category: "Televisão", location: "Remoto", roles: 2, slots: 2, deadline: { text: "Encerra em 3 dias" }, fee: "a-definir" },
  { title: "Videoclipe de banda independente", category: "Videoclipe", location: "Belo Horizonte", roles: 4, slots: 10, deadline: { text: "" }, fee: 400, expired: true },
  { title: "Peça de teatro infantil", category: "Teatro", location: "Curitiba", roles: 5, slots: 5, deadline: { text: "Encerra em 20 dias" }, fee: 1800, status: "convite" },
];

const footerColumns = [
  { title: "Good Casting", links: [{ label: "Sobre nós", href: "#" }, { label: "Manifesto", href: "#" }] },
  { title: "Para talentos", links: [{ label: "Criar perfil", href: "#" }, { label: "Como funciona", href: "#" }] },
  { title: "Para produtoras", links: [{ label: "Publicar casting", href: "#" }, { label: "Planos", href: "#" }] },
  { title: "Políticas", links: [{ label: "Privacidade", href: "#" }, { label: "Termos", href: "#" }] },
];

function Timeline() {
  const [menu, setMenu] = useState(false);
  const [filters, setFilters] = useState(false);
  const [view, setView] = useState<CardGridView>(3);
  const [saved, setSaved] = useState<string[]>([]);
  const [category, setCategory] = useState<string[]>(["Todos"]);

  const list = castings.filter((c) => category[0] === "Todos" || c.category === category[0]);

  return (
    // Header sticky de 48px (`h-12`): quem rola é o `<html>` do iframe, então o `scroll-padding-top`
    // vai nele (`html:has(...)`), para o foco não ficar escondido sob o Header (WCAG 2.4.11).
    // Os controles do próprio Header anulam esse recuo (`scroll-margin-top: -48px`, no componente).
    <div className="-m-6 bg-base [html:has(&)]:scroll-pt-12">
      {/* Primeiro focável da tela (WCAG 2.4.1): leva ao `<main id="conteudo-principal">`, o alvo padrão do SkipLink. */}
      <SkipLink />
      <Header
        variant="solid"
        sticky
        logo={<Monogram width={56} alt="Good Casting" />}
        menuOpen={menu}
        menuId="menu-principal"
        onMenuClick={() => setMenu(true)}
        search={{ onClick: () => {} }}
        actions={[
          { label: "Salvos", icon: "heart", count: saved.length, href: "#" },
          { label: "Perfil", icon: "user", href: "#" },
        ]}
      />
      <MenuDrawer id="menu-principal" open={menu} onOpenChange={setMenu} sections={sections} />

      {/* `outline-none`: o SkipLink foca o `<main>` (com `tabindex="-1"`) só para mover o ponto de leitura. */}
      <main id="conteudo-principal" className="mx-auto max-w-[1280px] px-4 pb-12 outline-none lg:px-10">
        <div className="py-8">
          <h1 className="font-display text-display">Castings abertos</h1>
          <p className="mt-1 text-body text-content-mid">Good Casting. Uma plataforma. Mil oportunidades.</p>
        </div>

        <Banner title="Complete seu perfil" actions={<Button variant="brand" size="s">Completar perfil</Button>} className="mb-6 bg-brand-soft">
          Book e vídeo ajudam quem seleciona a conhecer você.
        </Banner>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <ChipSelector
            aria-label="Categoria"
            options={["Todos", "Publicidade", "Cinema", "Televisão", "Moda", "Teatro"].map((value) => ({ value }))}
            value={category}
            onValueChange={setCategory}
            className="w-auto"
          />
          <div className="flex items-center gap-4">
            <Button variant="secondary" size="s" iconStart="filter" onClick={() => setFilters(true)}>
              Filtros
            </Button>
            {/* Abaixo do `md` a grade de castings tem 1 coluna em qualquer `view`: o seletor só aparece a partir dali. */}
            <ViewSelector
              options={[1, 2, 3]}
              value={view}
              onValueChange={(v) => setView(v as CardGridView)}
              className="hidden md:inline-flex"
            />
          </div>
        </div>

        <CardGrid kind="castings" view={view} aria-label="Castings">
          {list.map((c) => (
            <CastingCard
              key={c.title}
              href="#"
              // Logo abaixo do `h1` da página: título do cartão em `h2` (o padrão `h3` pularia um nível).
              titleAs="h2"
              title={c.title}
              category={c.category}
              location={c.location}
              roles={c.roles}
              slots={c.slots}
              deadline={c.deadline.text ? c.deadline : undefined}
              fee={{ amount: c.fee, upTo: typeof c.fee === "number" }}
              status={c.status}
              expired={c.expired}
              cover={c.cover ? { label: c.cover } : undefined}
              saved={saved.includes(c.title)}
              onSavedChange={(on) =>
                setSaved((s) => (on ? [...s, c.title] : s.filter((t) => t !== c.title)))
              }
            />
          ))}
        </CardGrid>
      </main>

      <Footer
        columns={footerColumns}
        region={{ country: "Brasil", language: "Português" }}
        legal="© 2026 Good Casting. Exemplo para documentação."
      />

      <Drawer
        open={filters}
        onOpenChange={setFilters}
        title="Filtros"
        footer={
          <Button fullWidth size="l" onClick={() => setFilters(false)}>
            Ver resultados
          </Button>
        }
      >
        <div className="flex flex-col gap-8">
          <ChipSelector
            label="Localização"
            multiple
            options={["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Curitiba", "Remoto"].map((value) => ({ value }))}
          />
          <ChipSelector
            label="Cachê"
            options={["Qualquer", "Até R$ 1.000", "R$ 1.000–5.000", "Acima de R$ 5.000"].map((value) => ({ value }))}
            defaultValue={["Qualquer"]}
          />
          <ChipSelector
            label="Perfil"
            multiple
            options={["Ator / Atriz", "Modelo", "Figurante", "Locutor", "Bailarino"].map((value) => ({ value }))}
          />
        </div>
      </Drawer>
    </div>
  );
}

export const TimelineDeCastings: Story = {
  name: "Timeline de castings",
  render: () => <Timeline />,
};

const personagens = [
  { id: "mae", nome: "Mãe", perfil: "Feminino · 35–45 anos", fee: 2500 },
  { id: "filha", nome: "Filha", perfil: "Feminino · 8–12 anos", fee: 1500 },
  { id: "vizinho", nome: "Vizinho", perfil: "Masculino · 50–65 anos", fee: 800 },
];

export const DetalheDoCasting: Story = {
  name: "Detalhe do casting",
  parameters: { layout: "padded" },
  render: () => (
    <main className="mx-auto max-w-[1100px]">
      <Breadcrumbs items={[{ label: "Castings", href: "#" }, { label: "Publicidade", href: "#" }, { label: "Campanha de verão" }]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <MediaPlaceholder aspect="16/9" label="Imagem da campanha" />
          <div className="space-y-3">
            <StatusBadge status="enviada" />
            <h1 className="font-display text-display">Campanha de verão — marca de cosméticos</h1>
            <p className="text-body text-content-mid">Produtora Luz Norte · São Paulo · Gravação 12–14 de março</p>
          </div>
          <Tabs
            label="Seções do casting"
            items={[
              {
                id: "sobre",
                label: "Sobre",
                content: (
                  <p className="max-w-[640px] pt-4 text-body">
                    Campanha nacional para televisão e redes sociais. Procuramos uma família natural e
                    luminosa para um dia de praia. Gravação em externas, com direitos de imagem por 12
                    meses no Brasil.
                  </p>
                ),
              },
              {
                id: "personagens",
                label: "Personagens (3)",
                content: (
                  <Accordion type="multiple" className="pt-2">
                    {personagens.map((p) => (
                      <AccordionItem key={p.id} value={p.id} title={`${p.nome} — ${p.perfil}`}>
                        <div className="flex items-center justify-between pb-4">
                          <p className="text-body text-content-mid">Sem falas. Experiência em publicidade é um plus.</p>
                          <FeeLabel amount={p.fee} align="end" />
                        </div>
                      </AccordionItem>
                    ))}
                  </Accordion>
                ),
              },
              { id: "produtora", label: "Produtora", content: <p className="pt-4 text-body">Luz Norte Produções, São Paulo.</p> },
            ]}
          />
        </div>
        <aside className="space-y-6 self-start rounded-lg border border-line-subtle p-6 lg:sticky lg:top-6">
          <FeeLabel amount={2500} upTo size="m" />
          <Divider />
          <ul className="space-y-2 text-body">
            <li className="flex justify-between"><span className="text-content-mid">Prazo</span><span>até 20 de fevereiro</span></li>
            <li className="flex justify-between"><span className="text-content-mid">Vagas</span><span>6</span></li>
            <li className="flex justify-between"><span className="text-content-mid">Local</span><span>São Paulo</span></li>
          </ul>
          <Button variant="brand" size="l" fullWidth>
            Quero me candidatar
          </Button>
          <Button variant="secondary" size="m" fullWidth iconStart="heart">
            Salvar casting
          </Button>
        </aside>
      </div>
    </main>
  ),
};

const talentos = [
  { name: "Ana Ribeiro", age: 38, location: "São Paulo", skills: ["Atriz", "Modelo"], match: 96, verified: true },
  { name: "Beatriz Costa", age: 41, location: "Rio de Janeiro", skills: ["Atriz", "Locução", "Inglês"], match: 91 },
  { name: "Carla Mendes", age: 36, location: "São Paulo", skills: ["Modelo"], match: 88, verified: true },
  { name: "Diana Alves", age: 44, location: "Salvador", skills: ["Atriz", "Dança", "Canto", "Francês"], match: 84 },
  { name: "Eva Martins", age: 39, location: "Recife", skills: ["Atriz"], match: 80 },
  { name: "Fernanda Rocha", age: 42, location: "São Paulo", skills: ["Modelo", "Influencer"], match: 77 },
];

function Shortlist() {
  const [fav, setFav] = useState<string[]>(["Ana Ribeiro"]);
  return (
    <main className="mx-auto max-w-[1280px]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label text-content-mid">Campanha de verão · Personagem "Mãe"</p>
          <h1 className="font-display text-display">Candidatos (24)</h1>
        </div>
        <p className="text-label text-content-mid">{fav.length} na shortlist</p>
      </div>
      <CardGrid kind="talents" view={2} aria-label="Candidatos">
        {talentos.map((t) => (
          <TalentCard
            key={t.name}
            href="#"
            // Logo abaixo do `h1` da página: nome em `h2` (o padrão `h3` pularia um nível).
            nameAs="h2"
            {...t}
            saved={fav.includes(t.name)}
            onSavedChange={(on) => setFav((f) => (on ? [...f, t.name] : f.filter((n) => n !== t.name)))}
          />
        ))}
      </CardGrid>
    </main>
  );
}

export const ShortlistDeTalentos: Story = {
  name: "Candidatos de um personagem",
  parameters: { layout: "padded" },
  render: () => <Shortlist />,
};

export const CompletarPerfil: Story = {
  name: "Completar perfil",
  parameters: { layout: "padded" },
  render: () => (
    <main className="mx-auto max-w-[480px] py-6">
      <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-1">
          <p className="text-label text-content-mid">Passo 2 de 4</p>
          <h1 className="font-display text-display">Conte sobre você</h1>
          <div className="mt-4 h-1 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div className="h-full w-1/2 rounded-full bg-brand" />
          </div>
        </div>
        <TextField label="Nome artístico" autoComplete="nickname" />
        <ChipSelector
          label="Perfis"
          multiple
          max={3}
          helperText="Escolha até 3."
          options={["Ator / Atriz", "Modelo", "Figurante", "Locutor", "Bailarino", "Influencer"].map((value) => ({ value }))}
          defaultValue={["Modelo"]}
        />
        <div className="flex flex-wrap gap-8">
          <div className="space-y-2">
            <p className="text-label text-content-low">Altura</p>
            <NumberStepper label="Altura" min={100} max={220} defaultValue={170} unit="cm" size="m" />
          </div>
          <div className="space-y-2">
            <p className="text-label text-content-low">Experiência</p>
            <NumberStepper label="Experiência" min={0} max={50} defaultValue={2} unit="anos" size="m" />
          </div>
        </div>
        <TextArea label="Sobre mim" helperText="Formação, trabalhos marcantes, idiomas." />
        <div className="flex gap-3">
          <Button variant="secondary" size="l" className="flex-1">
            Anterior
          </Button>
          <Button type="submit" variant="brand" size="l" className="flex-1">
            Próximo
          </Button>
        </div>
      </form>
    </main>
  ),
};

const redesSociais = [
  { icon: "facebook", nome: "Facebook" },
  { icon: "instagram", nome: "Instagram" },
  { icon: "google", nome: "Google" },
] as const;

/**
 * Tela Entrar-redes, em português de Portugal (`lang="pt-PT"` no `main`). A ordem dos elementos segue a referência Tock
 * no Mobbin: primeiro as redes sociais, depois "ou", depois e-mail e palavra-passe (D-42). O visual é o do DS.
 */
function TelaEntrarRedes() {
  // O id vem de `useId` para não se repetir se a tela for montada mais de uma vez.
  const palavraPasseId = useId();
  const [palavraPasseVisivel, setPalavraPasseVisivel] = useState(false);
  return (
    <main lang="pt-PT" className="mx-auto mt-10 max-w-99.5">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Monogram width={120} className="mx-auto" />
        <h1 className="pt-4 text-center font-display text-heading">Iniciar sessão na Good Casting</h1>
        {/* Um botão por rede, com ícone e nome, na largura da coluna, com 10px entre eles (D-42). 40px de altura (tamanho
            s), a altura dos botões de rede desde a D-37. Hover e pressionado com fundo Azul Tiffany 30% e borda Tiffany,
            só nesta tela; em repouso a borda segue `line`, e a variante secondary do DS segue com fundo a 20% (D-40).
            type="button": não envia o form. */}
        <div className="space-y-2.5">
          {redesSociais.map(({ icon, nome }) => (
            <Button
              key={icon}
              type="button"
              variant="secondary"
              size="s"
              fullWidth
              iconStart={icon}
              className="hover:border-brand hover:bg-brand/30 active:border-brand active:bg-brand/30"
            >
              Continuar com {nome}
            </Button>
          ))}
        </div>
        {/* "ou" entre duas linhas separa as redes do e-mail. As linhas são decorativas e saem da árvore de acessibilidade. */}
        <div className="flex items-center gap-3">
          <Divider decorative className="w-auto flex-1" />
          <span className="text-label text-content-mid">ou</span>
          <Divider decorative className="w-auto flex-1" />
        </div>
        <TextField label="E-mail" type="email" placeholder="Introduza o seu e-mail" autoComplete="email" />
        {/* O botão Mostrar/Ocultar vem por `endAdornment` para o nome acessível dizer "palavra-passe" (o padrão do
            TextField diz "senha"). A recuperação fica logo abaixo do campo, alinhada à esquerda, como no Tock. */}
        <div className="space-y-2">
          <TextField
            id={palavraPasseId}
            label="Palavra-passe"
            type={palavraPasseVisivel ? "text" : "password"}
            autoComplete="current-password"
            endAdornment={
              <TextField.AdornmentButton
                onClick={() => setPalavraPasseVisivel((v) => !v)}
                aria-label={palavraPasseVisivel ? "Ocultar palavra-passe" : "Mostrar palavra-passe"}
                aria-controls={palavraPasseId}
              >
                {palavraPasseVisivel ? "Ocultar" : "Mostrar"}
              </TextField.AdornmentButton>
            }
          />
          <Link href="#" className="inline-block">
            Esqueceu-se da palavra-passe?
          </Link>
        </div>
        <Button type="submit" fullWidth size="l">
          Iniciar sessão
        </Button>
        {/* text-body: o mesmo tamanho do Link (size="body", o padrão para link dentro de texto). */}
        <p className="text-center text-body">
          Ainda não tem conta?{" "}
          <Link href="#" variant="underline">
            Criar perfil
          </Link>
        </p>
        <p className="pt-10 text-label text-content-mid">
          Ao continuar, aceita os termos de utilização e a política de privacidade.
        </p>
      </form>
    </main>
  );
}

export const Entrar: Story = {
  name: "Entrar",
  parameters: { layout: "padded" },
  render: () => (
    <main className="mx-auto mt-10 max-w-99.5">
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Monogram width={120} className="mx-auto" />
        <h1 className="pt-4 text-center font-display text-heading">Entrar na Good Casting</h1>
        <TextField label="E-mail" type="email" placeholder="Digite seu e-mail" autoComplete="email" />
        <TextField label="Senha" type="password" autoComplete="current-password" />
        <Button type="submit" fullWidth size="l">
          Entrar
        </Button>
        {/* text-body: o mesmo tamanho do Link (size="body", o padrão para link dentro de texto). */}
        <p className="text-center text-body">
          Ainda não tem conta?{" "}
          <Link href="#" variant="underline">
            Criar perfil
          </Link>
        </p>
        <p className="pt-10 text-label text-content-mid">
          Ao continuar, você aceita os termos de uso e a política de privacidade.
        </p>
      </form>
    </main>
  ),
};

export const EntrarRedes: Story = {
  name: "Entrar-redes",
  parameters: { layout: "padded" },
  render: () => <TelaEntrarRedes />,
};
