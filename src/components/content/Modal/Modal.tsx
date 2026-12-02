import { cva } from "class-variance-authority";
import {
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type Ref,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../../lib/cn";
import { useMergedRefs } from "../../form/FormField/field";
import { CloseButton } from "../_internal/CloseButton";
import { useControllableState } from "../_internal/useControllableState";
import { useOverlay, usePortalTheme } from "../_internal/useOverlay";

export const modalPanelVariants = cva(
  [
    "relative flex max-h-[calc(100dvh-32px)] w-full flex-col rounded-lg bg-surface text-content",
    "outline-none animate-gc-fade-in",
  ],
  {
    variants: {
      size: {
        s: "max-w-100",
        m: "max-w-140",
        l: "max-w-200",
      },
    },
    defaultVariants: { size: "m" },
  },
);

export interface ModalProps extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  /** Painel do diálogo; `null` enquanto fechado. */
  ref?: Ref<HTMLDivElement>;
  /** Aberto (controlado). */
  open?: boolean;
  /** Aberto inicial (não controlado). */
  defaultOpen?: boolean;
  /** Pedido de abrir/fechar (Esc, backdrop, botão Fechar). */
  onOpenChange?: (open: boolean) => void;
  /** Título (`text-title-s`, 16/24, `font-semibold`, caixa normal). Rotula o diálogo. */
  title: ReactNode;
  /** Texto de apoio abaixo do título. Descreve o diálogo. */
  description?: ReactNode;
  /** Ações no rodapé (ex.: Buttons). */
  footer?: ReactNode;
  /** Largura máxima: 400, 560 (padrão) ou 800px. */
  size?: "s" | "m" | "l";
  /** Fecha ao clicar no backdrop. Padrão `true`. */
  closeOnBackdrop?: boolean;
  /** Esconde o botão Fechar (o diálogo continua a fechar com Esc). */
  hideClose?: boolean;
  /** Rótulo do botão Fechar. */
  closeLabel?: string;
  /** Elemento que recebe o foco ao abrir. Padrão: o painel. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /**
   * Destino do portal. Padrão `document.body`. O tema do diálogo continua sendo o do
   * `[data-theme]` mais próximo do lugar onde o Modal está na árvore (ilha de tema).
   */
  container?: Element | null;
}

export function Modal({
  ref,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  title,
  description,
  footer,
  size,
  closeOnBackdrop = true,
  hideClose = false,
  closeLabel = "Fechar",
  initialFocusRef,
  container,
  className,
  children,
  ...rest
}: ModalProps) {
  const [open, setOpen] = useControllableState(openProp, defaultOpen, onOpenChange);
  const panelRef = useRef<HTMLDivElement>(null);
  // O `ref` de quem usa e o interno (foco, Tab preso, Escape do `useOverlay`) apontam para o painel.
  const mergedRef = useMergedRefs(panelRef, ref);
  const titleId = useId();
  const descriptionId = useId();
  const close = () => setOpen(false);

  // O portal sai da árvore: a âncora fica no lugar do Modal e a raiz do portal repete o tema da ilha.
  // `ready`: o portal só entra depois da montagem, para o HTML do servidor casar com o 1º render.
  const { anchorRef, theme, ready } = usePortalTheme(open);
  useOverlay({ active: open && ready, panelRef, onDismiss: close, initialFocusRef });

  if (!open) return null;

  const portal = ready && createPortal(
    <div data-theme={theme} className="fixed inset-0 z-overlay flex items-center justify-center p-4">
      <div
        aria-hidden
        className="absolute inset-0 bg-overlay animate-gc-fade-in"
        onClick={closeOnBackdrop ? close : undefined}
      />
      <div
        ref={mergedRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={cn(modalPanelVariants({ size }), className)}
        {...rest}
      >
        <header className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
          <div className="min-w-0">
            <h2 id={titleId} className="text-title-s font-semibold">
              {title}
            </h2>
            {description && (
              <p id={descriptionId} className="pt-1 text-body font-normal text-content-mid">
                {description}
              </p>
            )}
          </div>
          {!hideClose && <CloseButton label={closeLabel} onClick={close} className="-mt-1" />}
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6 text-body font-normal">
          {children}
        </div>
        {footer && (
          <footer className="flex flex-col-reverse gap-2 px-6 pb-6 md:flex-row md:justify-end">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    container ?? document.body,
  );

  return (
    <>
      <span hidden ref={anchorRef} />
      {portal}
    </>
  );
}
