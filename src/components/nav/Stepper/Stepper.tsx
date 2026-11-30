import { cva } from "class-variance-authority";
import { useEffect, useRef, type ComponentPropsWithoutRef, type Ref } from "react";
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
  className,
  ...rest
}: StepperProps) {
  const total = steps.length;
  const active = Math.min(Math.max(0, Math.floor(current)), Math.max(0, total - 1));
  const currentRef = useRef<HTMLSpanElement>(null);
  const focusAfterSelect = useRef(false);

  // O botão clicado vira a etapa atual (texto) e sai da árvore: leva o foco para ela,
  // senão ele cai no body. Só se o foco de fato se perdeu.
  useEffect(() => {
    if (!focusAfterSelect.current) return;
    focusAfterSelect.current = false;
    const focused = document.activeElement;
    if (!focused || focused === document.body) currentRef.current?.focus();
  }, [active]);

  if (total === 0) return null;

  return (
    <nav ref={ref} aria-label={ariaLabel} className={cn("min-w-0 max-w-full", className)} {...rest}>
      <ol className={listVariants({ align })}>
        {steps.map((step, index) => {
          const state: StepState = index < active ? "done" : index === active ? "current" : "upcoming";
          const isCurrent = state === "current";
          const number = index + 1;
          const srText = `Etapa ${number} de ${total}: ${step.label}, ${stateText[state]}`;

          const content = (
            <>
              {state === "done" && <Icon name="check" size={14} />}
              <span aria-hidden className={cn(isCurrent && "max-md:hidden")}>
                {number}.
              </span>
              {isCurrent && (
                // Abaixo de `md` só a etapa atual aparece, com a posição no fluxo.
                <span aria-hidden className="font-normal text-content-mid md:hidden">
                  Etapa {number} de {total} ·
                </span>
              )}
              <span aria-hidden className="min-w-0 truncate">
                {step.label}
              </span>
              <span className="sr-only">{srText}</span>
            </>
          );

          return (
            <li
              key={step.id ?? index}
              aria-current={isCurrent ? "step" : undefined}
              // As outras etapas saem da tela abaixo de `md`, mas seguem para o leitor de tela.
              className={cn("flex min-w-0 items-center gap-3", !isCurrent && "max-md:sr-only")}
            >
              {index > 0 && (
                <span aria-hidden className="h-px w-10 shrink-0 bg-line-subtle max-md:hidden" />
              )}
              {state === "done" && onStepSelect ? (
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
      </ol>
    </nav>
  );
}
