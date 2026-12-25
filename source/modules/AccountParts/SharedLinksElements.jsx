import { List } from "../components/ui/List.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";

export function SharedLinksTypeList(props) {
  return (
    <List
      line="slateGlassStrong"
      layout="row"
      gap="2"
      fullWidth
      borderBottom
      antialiased
      className="-mt-4"
      {...props}
    />
  );
}

export function SharedLinksItemOpenLinkText(props) {
  return (
    <TextLink
      variant="linkSoft"
      weight="semibold"
      className="disabled:pointer-events-none disabled:text-gray-400"
      {...props}
    />
  );
}
