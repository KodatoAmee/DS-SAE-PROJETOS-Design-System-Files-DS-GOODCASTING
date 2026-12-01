// Entrada do build JS da biblioteca (vite.config.ts > build.lib.entry).
// O import do CSS fica aqui, e não no index.ts, para não ir parar no index.d.ts:
// um `import "./styles/theme.css"` nos tipos quebra consumidor com `skipLibCheck: false`
// + `noUncheckedSideEffectImports`. O Vite extrai este CSS para `dist/lib/ds-goodcasting.css`
// (consumido via `ds-goodcasting/styles.css`). Os tipos saem do index.ts (dts-bundle-generator).
import "./styles/theme.css";

export * from "./index";
