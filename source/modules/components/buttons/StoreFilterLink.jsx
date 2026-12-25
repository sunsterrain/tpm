import { LinkButton } from "../ui/LinkButton.jsx";

export function StoreFilterLink(props) {
  return (
    <LinkButton
      variant="linkAuto"
      weight="semibold"
      layout="rowCenter"
      gap="2"
      {...props}
    />
  );
}
