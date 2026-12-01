import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "../../../lib/cn";
import { errorTextClass, helperTextClass, joinIds, staticLabel } from "./field";

/** Props que o `FormField` entrega ao controle filho. */
export interface FormFieldControlProps {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
}

export interface FieldMessageProps {
  /** Id do parágrafo de ajuda. Aponte o `aria-describedby` do controle para ele. */
  helperId?: string;
  /** Id do parágrafo de erro. Aponte o `aria-describedby` do controle para ele. */
  errorId?: string;
  /** Texto de ajuda. Some quando há erro. */
  helperText?: ReactNode;
  /** Mensagem de erro. Substitui a ajuda e sai em `role="alert"`. */
  error?: ReactNode;
  className?: string;
}

/**
 * Texto de ajuda (`text-label-s` 12/16, `text-content-mid`) e mensagem de erro
 * (`text-label-s` 12/16, `text-danger-text`), ambos peso 400. Com erro, a mensagem substitui
 * a ajuda. O erro usa `role="alert"` para ser anunciado quando aparece. Só exibe: ligar o
 * `aria-describedby` do controle ao id certo fica com quem usa (`useFieldIds` faz isso).
 */
export function FieldMessage({ helperId, errorId, helperText, error, className }: FieldMessageProps) {
  if (error) {
    return (
      <p id={errorId} role="alert" className={cn("mt-1", errorTextClass, className)}>
        {error}
      </p>
    );
  }
  if (helperText) {
    return (
      <p id={helperId} className={cn("mt-1", helperTextClass, className)}>
        {helperText}
      </p>
    );
  }
  return null;
}

/** Ids e atributos ARIA de um campo com ajuda/erro. */
export function useFieldIds(
  id: string | undefined,
  { helperText, error, describedBy }: { helperText?: ReactNode; error?: ReactNode; describedBy?: string },
) {
  const auto = useId();
  const controlId = id ?? auto;
  const helperId = `${controlId}-ajuda`;
  const errorId = `${controlId}-erro`;
  return {
    controlId,
    helperId,
    errorId,
    describedBy: joinIds(describedBy, error ? errorId : helperText ? helperId : undefined),
    invalid: error ? (true as const) : undefined,
  };
}

export interface FormFieldProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
  /** Rótulo estático acima do controle (`text-label` 13/18, peso 400, `text-content-low`). */
  label?: ReactNode;
  /** Texto de ajuda abaixo (`text-label-s` 12/16, `text-content-mid`). */
  helperText?: ReactNode;
  /** Mensagem de erro. Substitui a ajuda e marca o controle como inválido. */
  error?: string;
  /** Id do controle. Gerado com `useId` se ausente. */
  controlId?: string;
  /**
   * Controle. Como função, recebe `id`, `aria-describedby` e `aria-invalid` para espalhar
   * no elemento nativo.
   */
  children: ReactNode | ((control: FormFieldControlProps) => ReactNode);
}

/**
 * Invólucro de rótulo + ajuda + erro para um elemento nativo rotulável (`input`, `select`,
 * `textarea`) que não tem componente próprio no DS. Use só com esse elemento e a função-filho:
 * ela entrega `id`, `aria-describedby` e `aria-invalid` para espalhar nele. Com filho comum,
 * o `<label htmlFor>` e a ajuda ficam soltos, sem ligação com o controle. Controles do DS
 * (`TextField`, `Select`, `ChipSelector`...) já trazem rótulo, ajuda e erro: não os envolva.
 */
export function FormField({
  label,
  helperText,
  error,
  controlId,
  children,
  className,
  ...rest
}: FormFieldProps) {
  const ids = useFieldIds(controlId, { helperText, error });
  const control: FormFieldControlProps = {
    id: ids.controlId,
    "aria-describedby": ids.describedBy,
    "aria-invalid": ids.invalid,
  };
  return (
    <div className={cn("flex w-full flex-col", className)} {...rest}>
      {label && (
        <label htmlFor={ids.controlId} className={cn(staticLabel, "mb-2")}>
          {label}
        </label>
      )}
      {typeof children === "function" ? children(control) : children}
      <FieldMessage
        helperId={ids.helperId}
        errorId={ids.errorId}
        helperText={helperText}
        error={error}
      />
    </div>
  );
}
