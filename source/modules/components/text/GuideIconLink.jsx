import { Anchor } from "../ui/Anchor.jsx";

export function GuideIconLink(props) {
  return (
    <Anchor
      tone="faint"
      hoverTone="accentLight"
      noShrink
      transition="colors"
      {...props}
    />
  );
}
