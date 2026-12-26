import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { LinkButton } from "../../../shared/ui/LinkButton.jsx";

export function BackButton({ "data-element-id": elementId, onClick, children }) {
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
