import { ComposerIconButton } from "../../../shared/ui/buttons/ComposerIconButton.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import type { MouseEventHandler, ReactNode, RefObject } from "react";

interface ComposerActionButtonProps {
  elementID: string;
  label: string;
  ref?:
    | ((instance: HTMLButtonElement | null) => void | (() => void))
    | RefObject<HTMLButtonElement | null>;
  onClick: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

/** Icon button in the row under the message box. The label is also its tooltip. */
export function ComposerActionButton({
  elementID,
  label,
  ref,
  onClick,
  children,
}: ComposerActionButtonProps) {
  return (
    <ComposerIconButton
      data-element-id={elementID}
      ref={ref}
      aria-label={label}
      {...tooltip(label)}
      onClick={onClick}
    >
      {children}
    </ComposerIconButton>
  );
}
