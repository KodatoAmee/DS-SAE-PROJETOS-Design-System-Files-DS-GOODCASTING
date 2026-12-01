/*
 * Utilitários internos da frente Formulário. Não exportados pelo barril da frente
 * (evita colisão de nomes com outras frentes em src/index.ts).
 */
import { useCallback, useState, type Ref, type RefCallback } from "react";

/** Junta ids para `aria-describedby`, ignorando vazios. */
export function joinIds(...ids: unknown[]): string | undefined {
  const out = ids.filter((id): id is string => typeof id === "string" && id !== "").join(" ");
  return out || undefined;
}

/** Atribui o mesmo nó a vários refs (React 19: ref como prop). */
export function useMergedRefs<T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> {
  return useCallback((node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") ref(node);
      else ref.current = node;
    }
  }, refs);
}

/** Estado controlado **e** não controlado no mesmo componente. */
export function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? value : inner;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [current, set];
}

/* ---------- Foco das opções (Checkbox, Radio) ---------- */

/**
 * Foco visível de `Checkbox` e `Radio`, desenhado na caixa a partir do input oculto (`sr-only`):
 * contorno sólido de 2px em `brand-text`, deslocado 2px (o mesmo desenho do `focusRing`).
 * A cor fica fora do prefixo: assim o `transition-colors` da caixa não anima a cor do contorno,
 * só o estilo muda (de `hidden` para `solid`) e a cor já é a final no primeiro quadro.
 * Pede `group/choice` no `<label>` que envolve o input e a caixa.
 */
export const choiceFocusRing =
  "outline-hidden outline-2 outline-offset-2 outline-brand-text group-has-focus-visible/choice:outline-solid";

/* ---------- Classes compartilhadas dos campos de linha inferior ---------- */

/**
 * Contêiner com só a linha inferior de 1px. A altura vem de quem usa (40px em `TextField`
 * e `Select`; o `TextArea` cresce com o texto). O `relative` sustenta a linha de foco.
 */
export const fieldLine =
  "relative flex w-full items-end border-b transition-[border-color] duration-200 ease-gc";

/**
 * Linha de foco dos campos de linha (WCAG 2.4.7). Em foco, uma segunda linha de 1px colada
 * por dentro da borda engrossa a linha inferior para 2px, sem mudar a altura do campo nem
 * deslocar o conteúdo. Só a opacidade anima; a cor já está definida fora do foco.
 * Depende de um contêiner `relative` (o de `fieldLine`).
 */
const focusLineBase = [
  "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px",
  "after:opacity-0 after:transition-opacity after:duration-200 after:ease-gc",
  "focus-within:after:opacity-100",
].join(" ");

/** Linha de foco padrão em `line`: preta no claro, branca no escuro (21:1 sobre `base`). */
const focusLine = `${focusLineBase} after:bg-line`;

/** No erro a linha já é vermelha: a troca de cor não serve, a espessura de 2px marca o foco. */
const errorFocusLine = `${focusLineBase} after:bg-danger`;

/**
 * Estado da linha inferior. Padrão: `line-field` em repouso, `brand` (Tiffany) no hover sem
 * foco, e em foco linha de 2px em `line`. O hover não vale com foco (`not-focus-within`),
 * então o foco não perde para o ponteiro. Erro: `danger`, sem hover, foco também em 2px.
 */
export function fieldLineState({ error, disabled }: { error?: boolean; disabled?: boolean }) {
  if (disabled) return "border-content-disabled";
  if (error) return `border-danger ${errorFocusLine}`;
  return `border-line-field hover:not-focus-within:border-brand focus-within:border-line ${focusLine}`;
}

/**
 * Controle nativo (input/textarea/select): rótulo dentro da área, padding 18px 0 2px,
 * texto `text-body` (14/20, peso 400). O foco é a linha de 2px do contêiner; o
 * `focus:outline-hidden` tira o anel do navegador e mantém um contorno no modo de alto contraste.
 */
export const fieldControl = [
  "peer w-full min-w-0 flex-1 rounded-none border-0 bg-transparent",
  "pt-4.5 pb-0.5 text-body font-normal text-content",
  "focus:outline-hidden placeholder:text-content-low",
  "disabled:cursor-not-allowed disabled:text-content-disabled",
].join(" ");

/**
 * Esconde o placeholder enquanto o rótulo está em repouso (vazio e sem foco):
 * os dois ocupariam a mesma linha.
 */
export const fieldControlWithFloatingLabel =
  "placeholder:text-transparent focus:placeholder:text-content-low";

/**
 * Rótulo flutuante (`text-label` 13/18, peso 400, `text-content-low`): topo quando há valor
 * ou foco; na linha do texto quando vazio.
 */
export const floatingLabel = [
  "pointer-events-none absolute left-0 top-0 truncate",
  "text-label font-normal text-content-low",
  "transition-[top] duration-200 ease-gc",
].join(" ");

/** Classe que baixa o rótulo para a linha do texto quando o controle está vazio e sem foco. */
export const floatingLabelRest = "peer-[:placeholder-shown:not(:focus)]:top-5";

/** Rótulo estático (acima do controle; `text-label` 13/18, peso 400): grupos, seletores. */
export const staticLabel = "block text-label font-normal text-content-low";

/** Ajuda e erro: `text-label-s` 12/16, peso 400. */
export const helperTextClass = "text-label-s font-normal text-content-mid";
export const errorTextClass = "text-label-s font-normal text-danger-text";
