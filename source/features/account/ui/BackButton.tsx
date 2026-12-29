import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { MouseEventHandler, ReactNode } from "react";

interface BackButtonProps {
  "data-element-id": string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  children: ReactNode;
}

export function BackButton({ "data-element-id": elementId, onClick, children }: BackButtonProps) {
  return (
    <LinkButton
      data-element-id={elementId}
      onClick={onClick}
      variant="linkHover"
      className="font-medium flex items-center gap-2 text-sm dark:hover:text-blue-400"
    >
      <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
      {children}
    </LinkButton>
  );
}
