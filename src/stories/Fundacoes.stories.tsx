import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ComponentProps, type CSSProperties, type ReactNode, useLayoutEffect, useRef, useState } from "react";
import tokens from "../../tokens/tokens.json";
import { LOGO_MIN_WIDTH, Logo, Monogram } from "../components/brand";
import { cn } from "../lib/cn";
import { Icon, circumIconNames, iconNames } from "../components/icon";

const meta = {
  title: "Fundações",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Fundações do DS-GoodCasting. Marca do brandbook Good Casting (Azul Tiffany #81D8D0, preto, branco); tipo do DS: Bodoni Moda + Public Sans; tons de apoio e feedback herdados do app anterior da Good Casting. Dois temas: o escuro é o espelho do claro (Cor). Fonte canônica: `tokens/tokens.json`; runtime: `src/styles/theme.css`.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj;

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-1 font-display text-heading">{title}</h2>
      {note && <p className="mb-6 max-w-[640px] text-body text-content-mid">{note}</p>}
      {children}
    </section>
  );
}

/* ---------- Cor: os dois temas ---------- */

type Mode = "light" | "dark";
const MODES: Mode[] = ["light", "dark"];
const MODE_NAME: Record<Mode, string> = { light: "Claro", dark: "Escuro" };

type Rgba = [number, number, number, number];

/** Lê `rgb()`/`rgba()` do `getComputedStyle`. */
function parseColor(css: string): Rgba | null {
  const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)/.exec(css);
  if (!m) return null;
  const alpha = m[4] === undefined ? 1 : Number(m[4]) / (m[5] ? 100 : 1);
  return [Number(m[1]), Number(m[2]), Number(m[3]), alpha];
}

const toHex = ([r, g, b]: Rgba) => `#${[r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
const decimal = (n: number) => n.toFixed(2).replace(".", ",");

function luminance([r, g, b]: Rgba) {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Contraste WCAG 2.x. Cor com alfa é composta sobre o fundo antes, como o navegador faz. */
function contrastOver(fg: Rgba, bg: Rgba) {
  // Arredonda como o navegador, que compõe em 8 bits por canal.
  const mix = (i: 0 | 1 | 2) => Math.round(fg[i] * fg[3] + bg[i] * (1 - fg[3]));
  const [hi, lo] = [luminance([mix(0), mix(1), mix(2), 1]), luminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

const colorTokens = tokens.color as unknown as Record<Mode, Record<string, { $value?: unknown } | undefined>>;

/** Primitiva por trás do token, lida de tokens/tokens.json (`{color.primitive.x}`). */
function primitiveOf(mode: Mode, token: string) {
  const value = colorTokens[mode][token]?.$value;
  return typeof value === "string" ? /^\{color\.primitive\.([\w-]+)\}$/.exec(value)?.[1] : undefined;
}

type ColorRow = { token: string; cls: string; use: string };

// Classes literais: o Tailwind só gera o que encontra escrito por inteiro.
const colorGroups: { group: string; rows: ColorRow[] }[] = [
  {
    group: "Superfícies",
    rows: [
      { token: "base", cls: "bg-base", use: "Fundo da página" },
      { token: "surface", cls: "bg-surface", use: "Modal, gaveta, painel. Igual à base nos dois temas: o painel se separa pelo overlay" },
      { token: "muted", cls: "bg-muted", use: "Mídia vazia, esqueleto, hover" },
      { token: "sheet", cls: "bg-sheet", use: "Folha do app" },
      { token: "canvas", cls: "bg-canvas", use: "Fundo de tela do app" },
    ],
  },
  {
    group: "Conteúdo",
    rows: [
      { token: "content", cls: "bg-content", use: "Texto e ícones" },
      { token: "content-mid", cls: "bg-content-mid", use: "Texto secundário. Um degrau acima de content-low" },
      { token: "content-low", cls: "bg-content-low", use: "Rótulo de campo" },
      { token: "content-disabled", cls: "bg-content-disabled", use: "Desabilitado (isento de contraste)" },
    ],
  },
  {
    group: "Linhas",
    rows: [
      { token: "line", cls: "bg-line", use: "Contorno de botão" },
      { token: "line-subtle", cls: "bg-line-subtle", use: "Divisores. Decorativa" },
      { token: "line-field", cls: "bg-line-field", use: "Linha de campo, borda do Banner bottom. 3:1 em todos os fundos" },
    ],
  },
  {
    group: "Inverso",
    rows: [
      { token: "inverse", cls: "bg-inverse", use: "Botão primário, Toast, Tag sólida" },
      { token: "on-inverse", cls: "bg-on-inverse", use: "Texto sobre inverse" },
      { token: "inverse-hover", cls: "bg-inverse-hover", use: "Hover do primário" },
    ],
  },
  {
    group: "Marca",
    rows: [
      { token: "brand", cls: "bg-brand", use: "Azul Tiffany #81D8D0: destaque, seleção, progresso. Igual nos dois temas" },
      { token: "on-brand", cls: "bg-on-brand", use: "Texto sobre Tiffany: sempre preto" },
      { token: "brand-soft", cls: "bg-brand-soft", use: "Fundo de item selecionado" },
      { token: "brand-text", cls: "bg-brand-text", use: "Texto, link e anel de foco: o tom de marca de maior contraste com a base" },
      { token: "brand-hover", cls: "bg-brand-hover", use: "Tom intermediário entre a base e brand-text: hover da Pagination" },
    ],
  },
  {
    group: "Fixos da marca",
    rows: [
      { token: "circuit", cls: "bg-circuit", use: "Circuito do logotipo. Só decorativo" },
      { token: "night", cls: "bg-night", use: "Fundo alternativo das versões em branco do logotipo (p. 18)" },
      { token: "petrol", cls: "bg-petrol", use: "Azul-petróleo: fundo das versões em branco (p. 20–21). Medido no brandbook, não declarado" },
    ],
  },
  {
    group: "Feedback",
    rows: [
      { token: "info", cls: "bg-info", use: "Informação" },
      { token: "info-text", cls: "bg-info-text", use: "Texto de informação" },
      { token: "success", cls: "bg-success", use: "Sucesso" },
      { token: "success-text", cls: "bg-success-text", use: "Texto de sucesso" },
      { token: "warning", cls: "bg-warning", use: "Atenção" },
      { token: "warning-text", cls: "bg-warning-text", use: "Texto de atenção" },
      { token: "danger", cls: "bg-danger", use: "Borda e ícone de erro" },
      { token: "danger-text", cls: "bg-danger-text", use: "Texto de erro" },
    ],
  },
  {
    group: "Sobreposição",
    rows: [{ token: "overlay", cls: "bg-overlay", use: "Véu atrás de Modal, Drawer e MenuDrawer" }],
  },
];

/**
 * Célula de um tema: ilha `data-theme` com o fundo `base` daquele tema. Valor e contraste saem do
 * `getComputedStyle` (o que o theme.css entrega de fato); a primitiva sai do tokens.json.
 */
function ThemeColorCell({ mode, row }: { mode: Mode; row: ColorRow }) {
  const cell = useRef<HTMLTableCellElement>(null);
  const chip = useRef<HTMLSpanElement>(null);
  const [info, setInfo] = useState<{ value: string; ratio?: string }>();
  useLayoutEffect(() => {
    if (!cell.current || !chip.current) return;
    const bg = parseColor(getComputedStyle(cell.current).backgroundColor);
    const fg = parseColor(getComputedStyle(chip.current).backgroundColor);
    if (!bg || !fg || fg[3] === 0) {
      setInfo({ value: "não definido" });
      return;
    }
    const value = fg[3] < 1 ? `${toHex(fg)} a ${String(fg[3]).replace(".", ",")}` : toHex(fg);
    setInfo({ value, ratio: `${decimal(contrastOver(fg, bg))}:1` });
  }, [row.token]);
  const primitive = primitiveOf(mode, row.token);
  return (
    <td ref={cell} data-theme={mode} className="bg-base px-3 py-2 align-top text-content">
      <div className="flex items-center gap-3">
        <span ref={chip} className={cn("size-8 shrink-0 rounded-sm border border-line-subtle", row.cls)} />
        <span className="text-label-s">
          <span className="block font-medium">{info?.value ?? "…"}</span>
          {primitive && <span className="block text-content-mid">{primitive}</span>}
          {info?.ratio && <span className="block text-content-mid">{info.ratio}</span>}
        </span>
      </div>
    </td>
  );
}

function OverlaySample({ mode }: { mode: Mode }) {
  return (
    <figure>
      <div
        data-theme={mode}
        aria-hidden
        className="relative h-44 overflow-hidden rounded-lg border border-line-subtle bg-base text-content"
      >
        <div className="space-y-2 p-4">
          <p className="text-label font-medium">Castings abertos</p>
          <div className="h-2 w-3/4 rounded-xs bg-content-mid" />
          <div className="h-2 w-1/2 rounded-xs bg-content-mid" />
          <div className="mt-4 h-12 w-2/5 rounded-md border border-line-subtle bg-muted" />
        </div>
        <div className="absolute inset-0 bg-overlay" />
        <div className="absolute inset-y-0 right-0 w-1/2 bg-surface p-4">
          <p className="text-label font-medium">Painel</p>
          <p className="mt-1 text-label-s text-content-mid">surface sobre overlay</p>
        </div>
      </div>
      <figcaption className="mt-2 text-label-s text-content-mid">{MODE_NAME[mode]}</figcaption>
    </figure>
  );
}

function ElevationSample({ mode }: { mode: Mode }) {
  return (
    <figure>
      <div data-theme={mode} className="rounded-lg border border-line-subtle bg-base p-6 text-content">
        <div className="rounded-md border border-line-subtle bg-surface p-4 shadow-card">
          <p className="text-label font-medium">Cartão em hover</p>
          <p className="mt-1 text-label-s text-content-mid">shadow-card</p>
        </div>
      </div>
      <figcaption className="mt-2 text-label-s text-content-mid">{MODE_NAME[mode]}</figcaption>
    </figure>
  );
}

export const Cor: Story = {
  render: () => (
    <Section
      title="Cor"
      note="Preto, branco e Azul Tiffany (#81D8D0), como no brandbook. Tiffany não leva texto branco: texto sobre ele é sempre preto (12,7:1). A tabela mostra os dois temas lado a lado; a barra troca só o tema da página."
    >
      <h3 className="mb-2 text-title font-semibold">O escuro é o espelho do claro</h3>
      <ul className="mb-8 max-w-[720px] list-disc space-y-1 pl-5 text-body text-content-mid">
        <li>
          Onde o claro usa branco, o escuro usa preto, e vice-versa. Cada cinza do claro vira o cinza escuro que fica à mesma
          distância de contraste do preto que o original fica do branco, com o mesmo matiz. Por isso o contraste com a base se
          repete nos dois temas (<code>content-mid</code>: 8,02:1 no claro e 8,06:1 no escuro; <code>content-low</code>: 5,80:1
          nos dois).
        </li>
        <li>
          Texto secundário e rótulo de campo são degraus diferentes: <code>content-mid</code> usa <code>gray-700</code> (#4A5252;
          #9AA2A2 no escuro) e <code>content-low</code>, <code>gray-600</code> (#5F6767; #808888 no escuro). Os dois passam AA
          com a base; a diferença entre eles (1,38:1 no claro, 1,39:1 no escuro) marca hierarquia, não legibilidade.
        </li>
        <li>
          Tiffany continua Tiffany: <code>brand</code> e <code>on-brand</code> não mudam. Em cada tema, <code>brand-text</code>{" "}
          é o tom de marca de maior contraste com a base (#057571 no claro, Tiffany no escuro) e <code>brand-hover</code>, o
          intermediário (Tiffany no claro, #1F4F4B no escuro).
        </li>
        <li>
          Feedback: o preenchimento é o mesmo nos dois temas, porque o matiz carrega o significado. Só os textos mudam: um passo
          mais escuros que o preenchimento no claro, um passo mais claros no escuro.
        </li>
        <li>
          <code>overlay</code>: preto a 0,5 no claro, branco a 0,42 no escuro. O alfa diferente dá o mesmo contraste entre painel
          e fundo (3,95 e 3,94:1).
        </li>
        <li>Elevação: sombra no claro, contorno de 1px no escuro, porque sombra some no preto.</li>
        <li>
          Não invertem: <code>circuit</code>, <code>night</code>, <code>petrol</code>, o que fica sobre foto e o logotipo (no
          escuro troca a versão, não a cor).
        </li>
      </ul>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line-subtle text-label-s text-content-mid">
              <th className="py-2 pr-3 font-medium">Token</th>
              <th className="py-2 pr-3 font-medium">Uso</th>
              {MODES.map((m) => (
                <th key={m} className="px-3 py-2 font-medium">
                  {MODE_NAME[m]}
                </th>
              ))}
            </tr>
          </thead>
          {colorGroups.map((g) => (
            <tbody key={g.group}>
              <tr>
                <th colSpan={4} className="pt-6 pb-2 text-label font-semibold">
                  {g.group}
                </th>
              </tr>
              {g.rows.map((row) => (
                <tr key={row.token} className="border-t border-line-subtle">
                  <td className="py-2 pr-3 align-top text-label-s font-medium">
                    <code>{row.token}</code>
                  </td>
                  <td className="py-2 pr-3 align-top text-label-s text-content-mid">{row.use}</td>
                  {MODES.map((m) => (
                    <ThemeColorCell key={m} mode={m} row={row} />
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="mt-3 max-w-[720px] text-label-s text-content-mid">
        Em cada tema: valor do <code>theme.css</code>, primitiva do <code>tokens.json</code> e contraste com a base do mesmo
        tema (cor com alfa composta sobre a base). Nos neutros, o contraste se repete de um tema para o outro: é o espelho.
      </p>

      <h3 className="mt-12 mb-2 text-title font-semibold">Sobreposição</h3>
      <p className="mb-4 max-w-[720px] text-body text-content-mid">
        Véu <code>overlay</code> sobre a página e painel <code>surface</code> por cima. No claro, painel branco sobre véu cinza;
        no escuro, painel preto sobre véu cinza. O limite do painel aparece pela troca de tom, sem linha.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {MODES.map((m) => (
          <OverlaySample key={m} mode={m} />
        ))}
      </div>

      <h3 className="mt-12 mb-2 text-title font-semibold">Elevação</h3>
      <p className="mb-4 max-w-[720px] text-body text-content-mid">
        <code>shadow-card</code> e <code>shadow-overlay</code> são por tema: sombra no claro, contorno de 1px na cor de{" "}
        <code>line-field</code> no escuro (3,94:1 com a base).
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {MODES.map((m) => (
          <ElevationSample key={m} mode={m} />
        ))}
      </div>

      <p className="mt-8 text-body text-content-mid">Degradê da marca nos dois temas: Fundações › Marca › Grafismos.</p>
    </Section>
  ),
};

const typeScale: { cls: string; name: string; spec: string; display?: boolean }[] = [
  { cls: "text-display font-display", name: "display", spec: "28/34", display: true },
  { cls: "text-heading font-display", name: "heading", spec: "20/28", display: true },
  { cls: "text-title font-semibold", name: "title", spec: "18/24" },
  { cls: "text-title-s font-medium", name: "title-s", spec: "16/24" },
  { cls: "text-body", name: "body", spec: "14/20" },
  { cls: "text-action font-medium", name: "action", spec: "15/20" },
  { cls: "text-label", name: "label", spec: "13/18" },
  { cls: "text-label-s", name: "label-s", spec: "12/16" },
  { cls: "text-caption", name: "caption", spec: "10/14" },
];

type FontPair = { serif: string; sans: string; serifStack: string; sansStack: string };

/**
 * Escala tipográfica com um par de fontes. Troca `--font-display` e `--font-sans`
 * só dentro do bloco, então os tokens `font-display`/`font-sans` seguem valendo.
 */
function TypeSpecimen({ pair, title, note }: { pair: FontPair; title: string; note: string }) {
  return (
    <div
      className="font-sans"
      style={{ "--font-display": pair.serifStack, "--font-sans": pair.sansStack } as CSSProperties}
    >
      <Section title={title} note={note}>
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-line-subtle p-5">
            <p className="font-display text-display">Aa Bb Cc 0123</p>
            <p className="mt-2 text-label-s text-content-mid">Títulos · {pair.serif}</p>
          </div>
          <div className="rounded-lg border border-line-subtle p-5">
            <p className="text-display font-normal">Aa Bb Cc 0123</p>
            <p className="mt-2 text-label-s text-content-mid">Texto · {pair.sans}</p>
          </div>
        </div>
        <div className="divide-y divide-line-subtle border-y border-line-subtle">
          {typeScale.map((t) => (
            <div key={t.name} className="grid grid-cols-[120px_160px_1fr] items-baseline gap-4 py-4">
              <span className="text-label-s text-content-mid">{t.name}</span>
              <span className="text-label-s text-content-mid">
                {t.spec} · {t.display ? pair.serif : pair.sans}
              </span>
              <span className={t.cls}>Toda grande história começa por uma oportunidade.</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex gap-10">
          {(["font-normal", "font-medium", "font-semibold"] as const).map((w, i) => (
            <div key={w}>
              <p className={`text-title ${w}`}>Aa Casting</p>
              <p className="text-label-s text-content-mid">{[400, 500, 600][i]}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

const pairs: Record<"atual" | "5", FontPair> = {
  atual: {
    serif: "Bodoni Moda",
    sans: "Public Sans",
    serifStack: '"Bodoni Moda", Georgia, "Times New Roman", serif',
    sansStack: '"Public Sans", system-ui, -apple-system, "Segoe UI", Arial, sans-serif',
  },
  "5": {
    serif: "Bodoni Moda",
    sans: "Public Sans",
    serifStack: '"Bodoni Moda", Georgia, serif',
    sansStack: '"Public Sans", system-ui, sans-serif',
  },
};

export const Tipografia: Story = {
  render: () => (
    <TypeSpecimen
      pair={pairs.atual}
      title="Tipografia"
      note="Duas famílias: Bodoni Moda (serifada de alto contraste, ar de moda e fine art) em títulos; Public Sans (sem serifa neutra e legível) em todo o resto. 14px é a base; 400 texto, 500 ações, 600 títulos. O logotipo segue com as fontes do brandbook."
    />
  ),
};

export const Tipografia5: Story = {
  name: "Tipografia - 5",
  render: () => (
    <TypeSpecimen
      pair={pairs["5"]}
      title="Tipografia - 5"
      note="Candidato: Bodoni Moda + Public Sans. Serifa de alto contraste nos títulos e sem serifa neutra e legível no texto."
    />
  ),
};

/** Escala de espaço lida de tokens/tokens.json (`space`); chaves com `$` são metadados do grupo. */
const spaces = Object.entries(tokens.space)
  .flatMap(([k, v]) => (typeof v === "object" && "$value" in v ? [{ k, value: v.$value }] : []))
  .sort((a, b) => Number(a.k) - Number(b.k));

export const Espaco: Story = {
  name: "Espaço e tamanho",
  render: () => (
    <>
      <Section title="Espaço" note="Base 4px, igual à escala numérica do Tailwind. 16px é a margem lateral no app; 24px separa grupos.">
        <div className="space-y-3">
          {spaces.map((s) => (
            <div key={s.k} className="flex items-center gap-4">
              <span className="w-10 text-label-s text-content-mid">{s.k}</span>
              <span className="h-4 bg-content" style={{ width: s.value }} />
              <span className="text-label-s text-content-mid">{s.value}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Tamanho" note="Botão 40 · 48 · 56 (CTA do app), campo 40, alvo de toque 44. Raios: 4 · 6 · 10 · 12 (controles) · 16 · 24 · pílula.">
        <div className="flex items-end gap-6">
          {[40, 48, 56].map((h) => (
            <div key={h} className="text-center">
              <div className="w-24 rounded-control border border-line" style={{ height: h }} />
              <p className="mt-2 text-label-s text-content-mid">{h}px</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  ),
};

const motionNames: Record<string, string> = { "duration-fast": "rápido", "duration-base": "base", "duration-slow": "lento" };

/**
 * Durações de transição lidas de tokens/tokens.json (`motion.duration-fast`, `-base`, `-slow`); a amostra usa a
 * variável `--gc-duration-*` do theme.css. `duration-pulse` fica de fora: é o ciclo do `animate-gc-pulse`, não transição.
 */
const durations = Object.entries(tokens.motion).flatMap(([k, v]) =>
  k in motionNames && v.$type === "duration" && typeof v.$value === "string" ? [{ k, value: v.$value, name: motionNames[k] }] : [],
);

export const Movimento: Story = {
  render: () => (
    <Section title="Movimento" note="200ms para hover e opacidade; 300–500ms para painéis e gavetas; 1600ms é o ciclo do pulso (Skeleton e carregamento do Button). Uma curva só, ease-gc (ease-in-out). Com prefers-reduced-motion, tudo cai para ~0ms e o pulso não se repete.">
      <div className="flex flex-wrap gap-10">
        {durations.map((m) => (
          <div key={m.k} className="group w-48 cursor-default">
            <div className="h-24 overflow-hidden border border-line">
              <div
                className="h-full w-1/3 bg-inverse transition-transform ease-gc group-hover:translate-x-[200%]"
                style={{ transitionDuration: `var(--gc-${m.k}, ${m.value})` }}
              />
            </div>
            <p className="mt-2 text-label-s text-content-mid">
              {m.value} · {m.name} (passe o mouse)
            </p>
          </div>
        ))}
      </div>
    </Section>
  ),
};

export const Grade: Story = {
  render: () => (
    <Section title="Grade e breakpoints" note="md 768 · lg 1024 · xl 1280 · 2xl 1920. Grade de talentos e castings com 2/4/6 colunas.">
      <div className="grid grid-cols-2 gap-x-2 gap-y-6 md:grid-cols-4 lg:grid-cols-6 lg:gap-x-10">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i}>
            <div className="aspect-[3/4] rounded-md bg-muted" />
            <p className="mt-2 text-label-s">Coluna {i + 1}</p>
          </div>
        ))}
      </div>
    </Section>
  ),
};

export const Iconografia: Story = {
  render: () => (
    <Section title="Iconografia" note="React Icons em traço fino: Circum Icons (`react-icons/ci`) e, onde ele não tem par sem moldura, Phosphor Light (`react-icons/pi`), que dá também os logos de marca, só para login social e links de redes, sempre monocromáticos. 20px por padrão. Decorativo por padrão; passe `label` quando o ícone for o único rótulo.">
      <div className="grid grid-cols-3 gap-6 md:grid-cols-6">
        {iconNames.map((n) => (
          <div key={n} className="flex flex-col items-center gap-2 border border-line-subtle py-6">
            <Icon name={n} />
            <span className="text-caption text-content-mid">{n}</span>
          </div>
        ))}
      </div>
      <h3 className="mt-12 mb-1 text-title font-semibold">Circum Icons completo ({circumIconNames.length})</h3>
      <p className="mb-6 max-w-[640px] text-body text-content-mid">
        Todo o Circum Icons fica disponível no componente com o prefixo <code>ci-</code>, por exemplo{" "}
        <code>{'<Icon name="ci-bag-1" />'}</code>. Use os nomes semânticos acima nos componentes do DS.
      </p>
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6 lg:grid-cols-8">
        {circumIconNames.map((n) => (
          <div key={n} className="flex flex-col items-center gap-2 border border-line-subtle px-1 py-4">
            <Icon name={n} />
            <span className="w-full truncate text-center text-caption text-content-mid">{n}</span>
          </div>
        ))}
      </div>
    </Section>
  ),
};

/* ---------- Marca (brandbook Good Casting, p. 10–21) ---------- */

/** Rótulo de seção no estilo do brandbook: teal, em caixa normal (D-19), com fio até a borda. */
function BrandLabel({ children }: { children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-4">
      <span className="shrink-0 text-label-s font-semibold text-brand-text">{children}</span>
      <span aria-hidden className="h-px flex-1 bg-brand-text/40" />
    </div>
  );
}

function BrandNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 flex max-w-[720px] items-start gap-3 text-label text-content-mid">
      <span
        aria-hidden
        className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-brand-text text-label-s font-semibold text-brand-text"
      >
        !
      </span>
      <span>{children}</span>
    </p>
  );
}

function BrandBlock({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="grid gap-8 border-t border-line-subtle py-12 lg:grid-cols-[280px_1fr]">
      <div>
        <h3 className="font-display text-heading">{title}</h3>
        <p className="mt-1 text-title-s text-content-mid">{lead}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

/**
 * Unidade X da área de proteção, proporcional à largura do logotipo (altura do "G").
 * Brandbook p. 14: X = altura do "G" do logotipo principal. Medido: o "G" tem 24,9% da largura do logotipo; o DS usa 25%.
 */
const xUnit = (logoWidth: number) => Math.round(logoWidth * 0.25);

/**
 * Unidade X do monograma: altura do "G" do monograma (p. 20), na prática a altura da pílula GD.
 * Medido na p. 20: 58,6% da largura do GD. O SVG do símbolo (`Monogram` `variant="simbolo"`) é recortado na pílula
 * (≈ 618×358, sem folga), então isso dá ≈ 58% da largura do componente.
 */
const monogramXUnit = (monogramWidth: number) => Math.round(monogramWidth * 0.58);

type LogoTone = NonNullable<ComponentProps<typeof Logo>["tone"]>;
type MonogramTone = NonNullable<ComponentProps<typeof Monogram>["tone"]>;

/**
 * `theme` vira `data-theme` no contêiner. "light" (padrão) é a ilha de tema da versão principal sobre branco, para
 * não virar preto sobre preto no tema escuro; use "dark" sobre preto, azul-noite ou petróleo, para o tracejado e os X ficarem legíveis.
 */
type ProtectionAreaProps = { width: number; bg?: string; theme?: "light" | "dark" } & (
  | { mark?: "logo"; tone?: LogoTone }
  | { mark: "monograma"; tone?: MonogramTone }
);

function ProtectionArea(props: ProtectionAreaProps) {
  const { width, bg = "bg-base", theme = "light" } = props;
  const x = props.mark === "monograma" ? monogramXUnit(width) : xUnit(width);
  return (
    <div
      className={cn("relative inline-block border border-dashed border-brand-text text-content", bg)}
      style={{ padding: x }}
      data-theme={theme}
    >
      {props.mark === "monograma" ? (
        <Monogram tone={props.tone ?? "preto"} width={width} alt="" />
      ) : (
        <Logo tone={props.tone ?? "principal"} width={width} alt="" />
      )}
      <span aria-hidden className="absolute left-1/2 -translate-x-1/2 text-label-s font-semibold text-brand-text" style={{ top: x / 2 - 8 }}>
        X
      </span>
      <span aria-hidden className="absolute left-1/2 -translate-x-1/2 text-label-s font-semibold text-brand-text" style={{ bottom: x / 2 - 8 }}>
        X
      </span>
      <span aria-hidden className="absolute top-1/2 -translate-y-1/2 text-label-s font-semibold text-brand-text" style={{ left: x / 2 - 4 }}>
        X
      </span>
      <span aria-hidden className="absolute top-1/2 -translate-y-1/2 text-label-s font-semibold text-brand-text" style={{ right: x / 2 - 4 }}>
        X
      </span>
    </div>
  );
}

const formatX = (u: number) => `${String(u).replace(".", ",")}X`;

/** Régua de cotas do módulo de construção (p. 13). Esquema sem escala: mostra a ordem e a proporção das cotas. */
function ModuleRuler({
  label,
  segments,
  vertical = false,
  axis = false,
}: {
  label: string;
  segments: { u: number; name?: string }[];
  vertical?: boolean;
  axis?: boolean;
}) {
  return (
    <figure>
      <figcaption className="mb-2 text-label-s text-content-mid">{label}</figcaption>
      <div className={cn("relative flex", vertical ? "w-max flex-col" : "w-full max-w-[440px]")}>
        {segments.map((s, i) => (
          <div
            key={i}
            className={cn("relative flex min-w-0 items-center", vertical ? "gap-2 pl-5" : "flex-col pt-4")}
            style={vertical ? { height: s.u * 28 } : { flex: `${s.u} 1 0` }}
          >
            <span aria-hidden className={cn("absolute bg-brand-text", vertical ? "inset-y-0 left-1.5 w-px" : "inset-x-0 top-1.5 h-px")} />
            <span aria-hidden className={cn("absolute bg-brand-text", vertical ? "top-0 left-0 h-px w-3" : "top-0 left-0 h-3 w-px")} />
            {i === segments.length - 1 && (
              <span aria-hidden className={cn("absolute bg-brand-text", vertical ? "bottom-0 left-0 h-px w-3" : "top-0 right-0 h-3 w-px")} />
            )}
            <span className="text-label-s font-semibold text-brand-text">{formatX(s.u)}</span>
            {s.name && <span className="text-label-s text-content-mid">{s.name}</span>}
          </div>
        ))}
        {axis && <span aria-hidden className="absolute -top-3 left-1/2 h-7 border-l border-dashed border-brand-text" />}
      </div>
      {axis && <p className="mt-2 max-w-[440px] text-center text-label-s text-brand-text">eixo central</p>}
    </figure>
  );
}

function Pending({ label }: { label: string }) {
  return (
    <div className="flex h-36 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-line-field p-4 text-center">
      <span className="text-label font-medium">{label}</span>
      <span className="text-label-s text-content-mid">Arquivo oficial pendente</span>
    </div>
  );
}

/**
 * "Imagem" movimentada feita só de CSS, sem foto de pessoa (D-17): listras e manchas claras nos tons do tema claro,
 * onde o logotipo branco se perde. Variáveis `--gc-*` do theme.css, sem hex solto.
 */
const busyTexture = [
  "radial-gradient(circle at 22% 30%, var(--gc-base) 0 10%, transparent 30%)",
  "radial-gradient(circle at 80% 72%, var(--gc-brand-soft) 0 12%, transparent 36%)",
  "repeating-linear-gradient(35deg, var(--gc-base) 0 4px, transparent 4px 13px)",
  "repeating-linear-gradient(-50deg, var(--gc-line-subtle) 0 2px, transparent 2px 9px)",
  "linear-gradient(120deg, var(--gc-brand-soft), var(--gc-brand) 50%, var(--gc-muted))",
].join(", ");

const wrongUses: { caption: string; tile: ReactNode }[] = [
  { caption: "Não distorcer ou deformar.", tile: <Logo width={150} alt="" style={{ transform: "scaleX(0.7)" }} /> },
  { caption: "Não alterar as cores.", tile: <Logo width={150} alt="" style={{ filter: "hue-rotate(110deg) saturate(3)" }} /> },
  {
    caption: "Não alterar a tipografia.",
    tile: (
      <span aria-hidden className="text-center leading-none">
        <span className="block text-[44px] font-semibold italic" style={{ fontFamily: "Georgia, serif" }}>
          Good
        </span>
        <span className="block text-label tracking-[0.4em]">CASTING</span>
      </span>
    ),
  },
  {
    caption: "Não alterar a posição dos elementos.",
    tile: (
      <span aria-hidden className="flex flex-col items-start leading-none">
        <span className="font-display text-[40px] font-semibold">GOOD</span>
        <span className="mt-1 text-label tracking-wide">CASTING</span>
      </span>
    ),
  },
  {
    caption: "Não aplicar efeitos, sombras ou contornos.",
    tile: <Logo width={150} alt="" style={{ filter: "drop-shadow(0 6px 6px rgb(0 0 0 / 0.55))" }} />,
  },
  { caption: "Não girar o logotipo.", tile: <Logo width={140} alt="" style={{ transform: "rotate(-18deg)" }} /> },
  {
    caption: "Não aplicar sobre fundos com baixo contraste.",
    tile: (
      <span data-theme="light" className="flex size-full items-center justify-center bg-inverse-hover">
        <Logo tone="branco" width={150} alt="" style={{ opacity: 0.55 }} />
      </span>
    ),
  },
  {
    caption: "Não aplicar sobre imagens sem o devido contraste.",
    tile: (
      <span data-theme="light" className="flex size-full items-center justify-center" style={{ backgroundImage: busyTexture }}>
        <Logo tone="branco" width={150} alt="" />
      </span>
    ),
  },
];

const logoConcept = [
  {
    k: "GOOD",
    words: "Elegância · Confiança · Credibilidade",
    text: "A tipografia clássica transmite sofisticação, solidez e autoridade.",
    cls: "font-display text-display",
  },
  {
    k: "CASTING",
    words: "Clareza · Especialização · Modernidade",
    text: "Composição contemporânea que reforça o posicionamento na indústria audiovisual.",
    cls: "text-display tracking-wide",
  },
  {
    k: "CIRCUITO",
    words: "Tecnologia · Conectividade · Inovação",
    text: "Os grafismos inspirados em circuitos representam a transformação digital, a conexão entre pessoas e a evolução do processo de casting.",
    cls: "text-display tracking-wide text-brand-text",
  },
];

const minSizes = [
  { k: "Impressão", min: "25 mm", rec: "40 mm", w: [120, 190] },
  { k: "Digital", min: `${LOGO_MIN_WIDTH} px`, rec: "200 px", w: [LOGO_MIN_WIDTH, 200] },
];

/** Degradê numa ilha de tema; as paradas saem do CSS calculado (--gc-gradient-from e --gc-gradient-to do tema). */
function GradientSample({ mode }: { mode: Mode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [stops, setStops] = useState<string[]>([]);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const found = getComputedStyle(ref.current).backgroundImage.match(/rgba?\([^)]*\)/g) ?? [];
    setStops(
      found.map((c) => {
        const parsed = parseColor(c);
        return parsed ? toHex(parsed).toUpperCase() : c;
      }),
    );
  }, []);
  return (
    <div
      ref={ref}
      data-theme={mode}
      className="flex h-36 flex-col justify-between rounded-lg border border-line-subtle bg-brand-gradient p-4 text-label font-medium text-content"
    >
      <span>
        {MODE_NAME[mode]} · {stops[0] ?? "…"}
      </span>
      <span>{stops[stops.length - 1] ?? "…"}</span>
    </div>
  );
}

export const Marca: Story = {
  render: () => (
    <Section
      title="Marca"
      note="Fonte: brandbook Good Casting (p. 10–21). Usar só os vetores oficiais da marca, via componentes `Logo` e `Monogram`. O logotipo segue as fontes do brandbook; a tipografia de interface do DS é Bodoni Moda + Public Sans."
    >
      <BrandBlock title="O logotipo" lead="O principal elemento de identificação da marca.">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-3 text-body text-content-mid">
            <p>Representa a união entre tecnologia, criatividade e indústria audiovisual.</p>
            <p>Uma marca moderna, inovadora e confiável, pensada para uma plataforma de alcance internacional.</p>
            <p>Como principal elemento da marca, deve ser usado de forma consistente em todos os pontos de contato.</p>
          </div>
          <div className="flex items-center justify-center rounded-lg bg-night p-10">
            <Logo tone="negativa" width={280} />
          </div>
        </div>
        <p className="mt-3 text-label-s text-content-mid">Logotipo principal</p>
      </BrandBlock>

      <BrandBlock title="Monograma" lead="O símbolo da Good Casting.">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <p className="text-body text-content-mid">
            As iniciais G e D formam uma assinatura visual única, para comunicar simplicidade, inovação e confiança. É o
            elemento de reconhecimento imediato em espaços pequenos (avatar, favicon, ícone do app).
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex h-36 items-center justify-center rounded-lg border border-line-subtle bg-base text-content" data-theme="light">
              <Monogram tone="preto" width={110} />
            </div>
            <div className="flex h-36 items-center justify-center rounded-lg bg-black">
              <Monogram tone="branco" width={110} />
            </div>
            <div className="flex h-44 items-center justify-center rounded-lg border border-line-subtle bg-base text-content" data-theme="light">
              <Monogram variant="completa" tone="preto" width={150} />
            </div>
            <div className="flex h-44 items-center justify-center rounded-lg bg-black">
              <Monogram variant="completa" tone="branco" width={150} />
            </div>
          </div>
        </div>
        <BrandNote>
          Símbolo (<code>variant="simbolo"</code>, padrão): só a pílula GD, para tamanhos pequenos. Completa (
          <code>variant="completa"</code>): pílula, “Casting” e ®, só em tamanhos grandes; no Header (56 px) “Casting” fica
          ilegível. Mínimo do monograma: pendente da marca.
        </BrandNote>
      </BrandBlock>

      <BrandBlock title="Conceito do logotipo" lead="Design com propósito: tradição, inovação e tecnologia.">
        <div className="grid gap-6 md:grid-cols-3">
          {logoConcept.map((c) => (
            <div key={c.k} className="rounded-lg border border-line-subtle p-5">
              <p className={c.cls}>{c.k}</p>
              <p className="mt-3 text-label font-semibold">{c.words}</p>
              <p className="mt-1 text-body text-content-mid">{c.text}</p>
            </div>
          ))}
        </div>
      </BrandBlock>

      <BrandBlock title="Grafismos" lead="Malha e degradê.">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <BrandLabel>Malha hexagonal</BrandLabel>
            <Pending label="Malha hexagonal (aguardando vetor oficial)" />
            <BrandNote>
              No canto superior esquerdo, ocupando até 15% da largura e 24% da altura da área, na cor <code>circuit</code>{" "}
              (#00FFFF). Só decorativa.
            </BrandNote>
          </div>
          <div>
            <BrandLabel>Degradê</BrandLabel>
            <div className="grid grid-cols-2 gap-3">
              {MODES.map((m) => (
                <GradientSample key={m} mode={m} />
              ))}
            </div>
            <BrandNote>
              Só decorativo, em telas institucionais. No escuro é o espelho do claro (preto para cinza). Texto sobre ele: apenas{" "}
              <code>content</code> (preto no claro, branco no escuro), de 21 a 7,57:1 nos dois temas.
            </BrandNote>
          </div>
        </div>
      </BrandBlock>

      <BrandBlock title="Construção" lead="Precisão em cada detalhe.">
        <div className="grid gap-10 md:grid-cols-[1fr_auto]">
          <div className="min-w-0 space-y-8">
            <p className="text-body text-content-mid">
              O logotipo é desenhado sobre um módulo geométrico que garante equilíbrio, legibilidade e consistência (p. 13). As
              proporções entre símbolo, tipografia e espaçamentos não mudam.
            </p>
            <ModuleRuler label="Largura de GOOD: 6X" segments={[{ u: 2 }, { u: 2 }, { u: 2 }]} />
            <ModuleRuler
              label="Base: simétrica ao eixo central"
              segments={[{ u: 1 }, { u: 1 }, { u: 3 }, { u: 1 }, { u: 3 }, { u: 1 }, { u: 1 }]}
              axis
            />
          </div>
          <ModuleRuler
            vertical
            label="Alturas, de cima para baixo"
            segments={[
              { u: 1, name: "margem" },
              { u: 3, name: "GOOD" },
              { u: 1, name: "respiro" },
              { u: 1.5, name: "CASTING" },
              { u: 1, name: "circuito" },
            ]}
          />
        </div>
        <BrandNote>
          Esquema sem escala, só com as cotas da p. 13. O X do módulo é uma unidade de grade (GOOD mede 3X de altura) e não é o
          X da área de proteção, que vale a altura inteira do “G” (p. 14).
        </BrandNote>
      </BrandBlock>

      <BrandBlock title="Área de proteção" lead="Respeitar o espaço.">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div className="space-y-3 text-body text-content-mid">
            <p>
              A unidade <strong className="text-content">X</strong> é a altura da letra “G” do logotipo principal (p. 14).
              Nenhum texto, imagem ou elemento gráfico entra na margem X em volta do logotipo ou do monograma.
            </p>
            <p>No monograma, X é a altura do “G” do próprio monograma (p. 20).</p>
          </div>
          <ProtectionArea width={200} />
        </div>
        <BrandNote>
          No DS, X sai da largura: 25% da largura do logotipo (50px para 200px; o “G” medido tem 24,9%) e 58% da largura do
          monograma (a altura da pílula GD, símbolo recortado na pílula).
        </BrandNote>
      </BrandBlock>

      <BrandBlock title="Dimensão mínima" lead="Garantir legibilidade.">
        <div className="grid gap-8 md:grid-cols-2">
          {minSizes.map((g) => (
            <div key={g.k}>
              <BrandLabel>{g.k}</BrandLabel>
              <div
                className="flex flex-wrap items-end gap-x-8 gap-y-6 rounded-lg border border-line-subtle bg-base p-5 text-content"
                data-theme="light"
              >
                {[
                  { t: "Tamanho mínimo", v: g.min, w: g.w[0] },
                  { t: "Tamanho recomendado", v: g.rec, w: g.w[1] },
                ].map((sz) => (
                  <div key={sz.t}>
                    <p className="mb-3 text-label-s text-content-mid">{sz.t}</p>
                    <Logo width={sz.w} alt="" />
                    <div className="mt-3 flex items-center" style={{ width: sz.w }}>
                      <span aria-hidden className="h-3 w-px bg-brand-text" />
                      <span aria-hidden className="h-px flex-1 bg-brand-text" />
                      <span aria-hidden className="h-3 w-px bg-brand-text" />
                    </div>
                    <p className="mt-1 text-label font-semibold text-brand-text">{sz.v}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <BrandNote>
          Valem para o logotipo principal (com tipografia). Abaixo de 120 px (Header, avatar, favicon), use o Monogram. O
          Header do DS usa o Monogram a 56 px. Mínimo do monograma: pendente da marca.
        </BrandNote>
      </BrandBlock>

      <BrandBlock title="Versões do logotipo" lead="Consistência em qualquer aplicação.">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <BrandLabel>Versão principal</BrandLabel>
            <div className="flex h-36 items-center justify-center rounded-lg border border-line-subtle bg-base text-content" data-theme="light">
              <Logo width={200} />
            </div>
          </div>
          <div>
            <BrandLabel>Versão negativa</BrandLabel>
            <div className="flex h-36 items-center justify-center rounded-lg bg-black">
              <Logo tone="negativa" width={200} />
            </div>
          </div>
          <div>
            <BrandLabel>Versão monocromática</BrandLabel>
            <div className="flex h-36 items-center justify-center rounded-lg border border-line-subtle bg-base text-content" data-theme="light">
              <Logo tone="preto" width={200} />
            </div>
          </div>
          <div>
            <BrandLabel>Versão horizontal</BrandLabel>
            <Pending label="Monograma | Logotipo" />
          </div>
          <div>
            <BrandLabel>Versão com símbolo</BrandLabel>
            <Pending label="Monograma sobre o logotipo" />
          </div>
          <div>
            <BrandLabel>Versão vertical</BrandLabel>
            <Pending label="Logotipo vertical" />
          </div>
        </div>
        <BrandNote>
          Sempre que possível, use a versão principal sobre fundo claro. Negativa e monocromática só quando a principal não
          garantir contraste.
        </BrandNote>
      </BrandBlock>

      <BrandBlock title="Versões em branco" lead="Visibilidade em qualquer fundo.">
        <BrandLabel>Logotipo em branco</BrandLabel>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex h-44 items-center justify-center rounded-lg bg-black">
            <Logo tone="branco" width={220} />
          </div>
          <div className="flex h-44 items-center justify-center rounded-lg bg-night">
            <Logo tone="branco" width={220} />
          </div>
        </div>
        <div className="mt-8">
          <BrandLabel>Monograma em branco</BrandLabel>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex h-44 items-center justify-center rounded-lg bg-black">
              <Monogram tone="branco" width={150} />
            </div>
            <div className="flex h-44 items-center justify-center rounded-lg bg-night">
              <Monogram tone="branco" width={150} />
            </div>
            <div className="flex h-44 items-center justify-center rounded-lg bg-black">
              <Monogram variant="completa" tone="branco" width={150} />
            </div>
            <div className="flex h-44 items-center justify-center rounded-lg bg-night">
              <Monogram variant="completa" tone="branco" width={150} />
            </div>
          </div>
        </div>
        <BrandNote>Só sobre fundos escuros ou de cor que garantam contraste. Sem efeitos, contornos ou sombras.</BrandNote>
      </BrandBlock>

      <BrandBlock title="Área de proteção nas versões" lead="Respeitar o espaço da marca.">
        <div className="flex flex-wrap items-center gap-8">
          <ProtectionArea width={180} />
          <ProtectionArea width={180} tone="branco" bg="bg-black" theme="dark" />
          <ProtectionArea width={180} tone="branco" bg="bg-night" theme="dark" />
          <ProtectionArea width={180} tone="branco" bg="bg-petrol" theme="dark" />
          <ProtectionArea mark="monograma" width={120} tone="branco" bg="bg-black" theme="dark" />
        </div>
        <BrandNote>A área de proteção vale para todas as versões do logotipo e do monograma.</BrandNote>
      </BrandBlock>

      <BrandBlock title="Usos incorretos" lead="Preservar a integridade da marca.">
        <BrandLabel>O que não fazer</BrandLabel>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {wrongUses.map((u) => (
            <li key={u.caption}>
              <div
                className="flex h-36 items-center justify-center overflow-hidden rounded-lg border border-line-subtle bg-base text-content"
                data-theme="light"
              >
                {u.tile}
              </div>
              <p className="mt-3 flex items-start gap-2 text-label text-content-mid">
                <span
                  aria-hidden
                  className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-brand-text text-brand-text"
                >
                  <Icon name="close" size={14} />
                </span>
                <span>{u.caption}</span>
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <BrandLabel>Uso correto</BrandLabel>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex h-32 items-center justify-center rounded-lg bg-night">
              <Logo tone="branco" width={170} />
            </div>
            <div className="flex h-32 items-center justify-center rounded-lg bg-petrol">
              <Logo tone="branco" width={170} />
            </div>
            <div className="flex h-32 items-center justify-center rounded-lg border border-line-subtle bg-base text-content" data-theme="light">
              <Logo width={170} />
            </div>
          </div>
        </div>
        <BrandNote>A lista não é exaustiva. Use sempre as versões do brandbook, respeitando cores, proporções e área de proteção.</BrandNote>
      </BrandBlock>
    </Section>
  ),
};
