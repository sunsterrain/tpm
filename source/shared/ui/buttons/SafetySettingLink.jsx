import { LinkButton } from "../LinkButton.jsx";

export function SafetySettingLink(props) {
  return (
    <LinkButton
      variant="linkAuto"
      weight="semibold"
      scale="xs"
      className="align-middle"
      {...props}
    />
  );
}
