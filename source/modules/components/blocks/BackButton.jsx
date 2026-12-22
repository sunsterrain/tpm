// A link with a left chevron that returns to the previous view.
import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.jsx";
import { LinkButton } from "../ui/LinkButton.jsx";
export function BackButton({
  "data-element-id": elementId,
  onClick,
  children,
}) {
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
      <ChevronLeftIcon className="w-3.5 h-3.5 shrink-0" />
      {children}
    </LinkButton>
  );
}
