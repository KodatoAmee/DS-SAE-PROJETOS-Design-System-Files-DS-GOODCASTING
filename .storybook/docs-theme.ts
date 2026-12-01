import { create } from "storybook/theming";
import tokens from "../tokens/tokens.json";

/**
 * Temas das páginas de docs do Storybook (DM-8), um por tema do DS.
 * Os valores saem de tokens/tokens.json (color.light / color.dark), a mesma fonte do theme.css: quando um token muda,
 * a página de docs acompanha. O segundo argumento de `color` só vale se o token sumir do JSON.
 */
export type DocsThemeName = "light" | "dark";

type TokenNode = { $value?: unknown };
type TokenGroup = Record<string, TokenNode | undefined>;

const primitives = tokens.color.primitive as unknown as TokenGroup;

function color(mode: DocsThemeName, name: string, fallback: string): string {
  const raw = (tokens.color[mode] as unknown as TokenGroup)[name]?.$value;
  if (typeof raw !== "string") return fallback;
  const ref = /^\{color\.primitive\.([\w-]+)\}$/.exec(raw);
  const value = ref ? primitives[ref[1]]?.$value : raw;
  return typeof value === "string" ? value : fallback;
}

const fontBase = tokens.font.family.sans.$value.map((f) => (f.includes(" ") ? `"${f}"` : f)).join(", ");

function docsTheme(mode: DocsThemeName, fallback: Record<string, string>) {
  const c = (name: string) => color(mode, name, fallback[name]);
  return create({
    base: mode,
    colorPrimary: c("brand"),
    // Links, seleção e foco das docs: o tom de marca de maior contraste com a base (#057571 no claro, Tiffany no escuro).
    colorSecondary: c("brand-text"),
    appBg: c("muted"),
    appContentBg: c("base"),
    appPreviewBg: c("base"),
    appHoverBg: c("muted"),
    appBorderColor: c("line-subtle"),
    appBorderRadius: 10,
    fontBase,
    textColor: c("content"),
    textInverseColor: c("on-inverse"),
    textMutedColor: c("content-mid"),
    barTextColor: c("content-mid"),
    barHoverColor: c("brand-text"),
    barSelectedColor: c("brand-text"),
    barBg: c("base"),
    buttonBg: c("base"),
    buttonBorder: c("line-field"),
    booleanBg: c("muted"),
    booleanSelectedBg: c("base"),
    inputBg: c("base"),
    inputBorder: c("line-field"),
    inputTextColor: c("content"),
    inputBorderRadius: 6,
  });
}

export const docsThemes = {
  light: docsTheme("light", {
    brand: "#81d8d0",
    "brand-text": "#057571",
    base: "#ffffff",
    muted: "#f5f5f5",
    "line-subtle": "#d3d3d3",
    "line-field": "#8b8b8b",
    content: "#000000",
    "content-mid": "#4a5252",
    "on-inverse": "#ffffff",
  }),
  dark: docsTheme("dark", {
    brand: "#81d8d0",
    "brand-text": "#81d8d0",
    base: "#000000",
    muted: "#0e0e0e",
    "line-subtle": "#2c2c2c",
    "line-field": "#6b6b6b",
    content: "#ffffff",
    "content-mid": "#9aa2a2",
    "on-inverse": "#000000",
  }),
} satisfies Record<DocsThemeName, ReturnType<typeof create>>;

export const toDocsThemeName = (value: unknown): DocsThemeName => (value === "dark" ? "dark" : "light");
