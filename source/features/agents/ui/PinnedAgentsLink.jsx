import { LinkButton } from "../../../shared/ui/LinkButton.jsx";

export function PinnedAgentsLink(props) {
  return (
    <LinkButton
      variant="linkHover"
      weight="semibold"
      transition="colors"
      scale="sm"
      align="center"
      className="md:text-base leading-normal font-inter"
      {...props}
    />
  );
}
