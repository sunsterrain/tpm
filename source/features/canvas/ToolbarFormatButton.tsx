import { tooltip } from "../../shared/ui/tooltip.ts";
import { ToolbarToggleButton } from "./ToolbarToggleButton.tsx";
import type { MouseEventHandler, ReactNode } from "react";

interface ToolbarFormatButtonProps {
  label: string;
  active?: boolean | string;
  disabled: boolean;
  onClick: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

export function ToolbarFormatButton({
  label,
  active,
  disabled,
  onClick,
  children,
}: ToolbarFormatButtonProps) {
  return (
    <ToolbarToggleButton
      type="button"
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      {...(tooltip(label) as any)}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={`${active ? "bg-gray-200 dark:bg-zinc-700" : ""}`}
    >
      {children}
    </ToolbarToggleButton>
  );
}
