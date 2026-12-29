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
      weight="medium"
      layout="row"
      gap="2"
      scale="sm"
      className="dark:hover:text-blue-400"
    >
      <ChevronLeftIcon size="3.5" noShrink />
      {children}
    </LinkButton>
  );
}
