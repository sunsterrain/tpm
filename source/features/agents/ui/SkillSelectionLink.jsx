import { LinkButton } from "../../../shared/ui/LinkButton.jsx";

export function SkillSelectionLink(props) {
  return (
    <LinkButton
      variant="linkSoft"
      weight="medium"
      scale="xs"
      className="disabled:opacity-50"
      {...props}
    />
  );
}
