import { cva } from "class-variance-authority";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type Ref,
} from "react";
import { cn, focusRing } from "../../../lib/cn";
import { Icon } from "../../icon";

export interface StepperStep {
  /** Texto da etapa, sem o número (o número é gerado: "1. Candidatura"). */
  label: string;
  /** Chave estável da etapa. Padrão: o índice. */
  id?: string;
}

export interface StepperProps extends Omit<ComponentPropsWithoutRef<"nav">, "children"> {
  ref?: Ref<HTMLElement>;
  /** Etapas do fluxo, na ordem. */
  steps: StepperStep[];
  /** Índice da etapa atual, base 0. Fora do intervalo, é limitado à primeira ou à última. */
  current: number;
  /** Nome acessível do `nav`. Padrão: "Etapas". */
  ariaLabel?: string;
  /** Torna clicáveis só as etapas concluídas (voltar). Sem ele, todas são texto. A partir de `md`. */
  onStepSelect?: (index: number) => void;
  /** Alinhamento da linha. Padrão: `center`. */
  align?: "center" | "start";
  /**
   * Como o stepper aparece abaixo de `md`. `text` (padrão): só a etapa atual, "Etapa 2 de 4 · Texto".
   * `circles`: todas as etapas em círculos numerados ligados por traço, a última com bandeira
   * (referência: Booking.com). A partir de `md` nada muda.
   */
  mobileLayout?: "text" | "circles";
}

type StepState = "done" | "current" | "upcoming";

const stateText: Record<StepState, string> = {
  done: "concluída",
  current: "atual",
  upcoming: "pendente",
};

const listVariants = cva("flex min-w-0 items-center gap-3", {
  variants: {
    align: { center: "justify-center", start: "justify-start" },
  },
  defaultVariants: { align: "center" },
});

const stepVariants = cva(
  "inline-flex min-h-6 min-w-0 items-center gap-1 whitespace-nowrap text-label",
  {
    variants: {
      state: {
        done: "font-normal text-content-mid",
        current: "font-medium text-content",
        upcoming: "font-normal text-content-low",
      },
    },
  },
);

// Círculo de 28px, só abaixo de `md`. Concluída e atual em Azul Tiffany (`brand`); pendente em `muted`.
const circleVariants = cva(
  "grid size-7 shrink-0 place-items-center rounded-full text-label font-medium md:hidden",
  {
    variants: {
      state: {
        done: "bg-brand text-on-brand",
        current: "bg-brand text-on-brand",
        upcoming: "bg-muted text-content-mid",
      },
    },
  },
);

/**
 * Janela de etapas visíveis a partir de `md`, quando nem todas cabem numa linha.
 * Começa na primeira etapa e anda para a direita conforme a atual avança: inclui sempre a atual
 * e, se couber, a seguinte. Com etapas escondidas, "… —" no início e "— …" no fim.
 */
function fitWindow(
  widths: number[],
  active: number,
  available: number,
  line: number,
  gap: number,
  ellipsis: number,
): [number, number] {
  const n = widths.length;
  // Entre duas etapas: gap da lista, traço e gap interno da etapa.
  const link = line + 2 * gap;
  const fits = (start: number, end: number) => {
    let w = 0;
    for (let i = start; i <= end; i++) w += widths[i] + (i > start ? link : 0);
    if (start > 0) w += ellipsis + link;
    if (end < n - 1) w += link + ellipsis;
    return w <= available + 0.5;
  };
  if (fits(0, n - 1)) return [0, n - 1];
  const next = Math.min(active + 1, n - 1);
  let start = 0;
  while (start < active && !fits(start, next)) start++;
  let end = fits(start, next) ? next : active;
  while (end < n - 1 && fits(start, end + 1)) end++;
  return [start, end];
}

/** Traço que chega à etapa `index`: cheio até a atual, meio cheio na que sai dela. */
function linkColor(index: number, active: number) {
  if (index <= active) return "bg-brand";
  if (index === active + 1) return "bg-linear-to-r from-brand from-50% to-line-subtle to-50%";
  return "bg-line-subtle";
}

const stepButton = cn(
  "transition-colors duration-200 ease-gc hover:text-content",
  focusRing,
);

export function Stepper({
  ref,
  steps,
  current,
  ariaLabel = "Etapas",
  onStepSelect,
  align = "center",
  mobileLayout = "text",
  className,
  ...rest
}: StepperProps) {
  const total = steps.length;
  const active = Math.min(Math.max(0, Math.floor(current)), Math.max(0, total - 1));
  const currentRef = useRef<HTMLSpanElement>(null);
  const focusAfterSelect = useRef(false);
  const listRef = useRef<HTMLOListElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState<[number, number] | null>(null);
  const labelsKey = steps.map((step) => step.label).join("\u0000");

  // Mede cada etapa numa camada invisível e escolhe a janela que cabe na largura do `nav`.
  useLayoutEffect(() => {
    const list = listRef.current;
    const measure = measureRef.current;
    const nav = list?.parentElement;
    if (!list || !measure || !nav) return;
    let alive = true;
    const update = () => {
      if (!alive) return;
      const navStyle = getComputedStyle(nav);
      const available =
        nav.clientWidth - parseFloat(navStyle.paddingLeft) - parseFloat(navStyle.paddingRight);
      const widths = Array.from(
        measure.querySelectorAll<HTMLElement>("[data-step]"),
        (el) => el.getBoundingClientRect().width,
      );
      const line = measure.querySelector<HTMLElement>("[data-line]")?.getBoundingClientRect().width ?? 0;
      const ellipsis =
        measure.querySelector<HTMLElement>("[data-ellipsis]")?.getBoundingClientRect().width ?? 0;
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const next = fitWindow(widths, active, available, line, gap, ellipsis);
      setRange((prev) => (prev && prev[0] === next[0] && prev[1] === next[1] ? prev : next));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(nav);
    document.fonts?.ready.then(update);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [active, total, labelsKey]);

  // O botão clicado vira a etapa atual (texto) e sai da árvore: leva o foco para ela,
  // senão ele cai no body. Só se o foco de fato se perdeu.
  useEffect(() => {
    if (!focusAfterSelect.current) return;
    focusAfterSelect.current = false;
    const focused = document.activeElement;
    if (!focused || focused === document.body) currentRef.current?.focus();
  }, [active]);

  if (total === 0) return null;

  const circles = mobileLayout === "circles";
  const stateOf = (index: number): StepState =>
    index < active ? "done" : index === active ? "current" : "upcoming";
  const [start, end] = range ?? [0, total - 1];

  return (
    <nav
      ref={ref}
      aria-label={ariaLabel}
      className={cn("relative w-full min-w-0 max-w-full", className)}
      {...rest}
    >
      {/* Camada de medida: invisível, fora da árvore de acessibilidade, recortada em 0×0. */}
      <div
        ref={measureRef}
        aria-hidden
        className="pointer-events-none invisible absolute top-0 left-0 h-0 w-0 overflow-hidden"
      >
        {steps.map((step, index) => (
          <span key={step.id ?? index} data-step className={cn(stepVariants({ state: stateOf(index) }), "w-max")}>
            {stateOf(index) === "done" && <Icon name="check" size={14} />}
            <span>{index + 1}.</span>
            <span>{step.label}</span>
          </span>
        ))}
        <span data-line className="block h-px w-10" />
        <span data-ellipsis className="inline-block w-max text-label">
          …
        </span>
      </div>
      <ol ref={listRef} className={cn(listVariants({ align }), circles && "max-md:gap-0")}>
        {start > 0 && (
          // Etapas escondidas antes da janela (só a partir de `md`).
          <li aria-hidden className="flex items-center text-label text-content-low max-md:hidden">
            …
          </li>
        )}
        {steps.map((step, index) => {
          const state = stateOf(index);
          const inWindow = index >= start && index <= end;
          const isCurrent = state === "current";
          const number = index + 1;
          const srText = `Etapa ${number} de ${total}: ${step.label}, ${stateText[state]}`;

          const isLast = index === total - 1;
          // No modo `circles` o texto visível sai abaixo de `md` (o círculo o substitui); o `sr-only` fica.
          const hideOnMobile = circles && "max-md:hidden";

          const content = (
            <>
              {state === "done" && (
                <Icon name="check" size={14} className={cn("text-brand-text", hideOnMobile)} />
              )}
              <span aria-hidden className={cn((isCurrent || circles) && "max-md:hidden")}>
                {number}.
              </span>
              {isCurrent && !circles && (
                // Abaixo de `md` só a etapa atual aparece, com a posição no fluxo.
                <span aria-hidden className="font-normal text-content-mid md:hidden">
                  Etapa {number} de {total} ·
                </span>
              )}
              <span aria-hidden className={cn("min-w-0 truncate", hideOnMobile)}>
                {step.label}
              </span>
              <span className="sr-only">{srText}</span>
            </>
          );

          return (
            <li
              key={step.id ?? index}
              aria-current={isCurrent ? "step" : undefined}
              // No modo `text`, as outras etapas saem da tela abaixo de `md`, mas seguem para o leitor de tela.
              className={cn(
                "flex min-w-0 items-center gap-3",
                !circles && !isCurrent && "max-md:sr-only",
                // Fora da janela, a etapa sai da tela a partir de `md`, mas segue para o leitor de tela.
                !inWindow && "md:sr-only",
                circles && "max-md:gap-0",
                circles && index > 0 && "max-md:flex-1",
              )}
            >
              {index > 0 && (
                <span
                  aria-hidden
                  className={cn(
                    "h-px w-10 shrink-0",
                    // Traço até a etapa atual em Azul Tiffany; o que sai da atual, até a metade.
                    linkColor(index, active),
                    !circles && "max-md:hidden",
                    circles && "max-md:w-auto max-md:flex-1",
                  )}
                />
              )}
              {circles && (
                <span aria-hidden className={circleVariants({ state })}>
                  {state === "done" ? (
                    <Icon name="check" size={14} />
                  ) : isLast ? (
                    <Icon name="ci-flag-1" size={16} />
                  ) : (
                    number
                  )}
                </span>
              )}
              {state === "done" && onStepSelect && inWindow ? (
                <>
                  {/* Botão só a partir de `md`: abaixo dele a etapa está fora da tela e um foco invisível não serve. */}
                  <button
                    type="button"
                    onClick={() => {
                      focusAfterSelect.current = true;
                      onStepSelect(index);
                    }}
                    className={cn(stepVariants({ state }), stepButton, "max-md:hidden")}
                  >
                    {content}
                  </button>
                  <span className={cn(stepVariants({ state }), "md:hidden")}>{content}</span>
                </>
              ) : isCurrent && onStepSelect ? (
                <span ref={currentRef} tabIndex={-1} className={cn(stepVariants({ state }), focusRing)}>
                  {content}
                </span>
              ) : (
                <span className={stepVariants({ state })}>{content}</span>
              )}
            </li>
          );
        })}
        {end < total - 1 && (
          // Etapas escondidas depois da janela (só a partir de `md`).
          <li aria-hidden className="flex items-center gap-3 text-label text-content-low max-md:hidden">
            <span className={cn("h-px w-10 shrink-0", linkColor(end + 1, active))} />…
          </li>
        )}
      </ol>
    </nav>
  );
}
