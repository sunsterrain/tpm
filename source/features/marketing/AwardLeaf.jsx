import { Box } from "../../shared/ui/Box.jsx";

export function AwardLeaf({ mirrored }) {
  return (
    <Box
      as="img"
      src="/assets/marketing/award-leaf.webp"
      alt={""}
      aria-hidden="true"
      noShrink
      h="8"
      hSm="9"
      aspect="653/1037"
      invert="dark base"
      scaleTo={mirrored ? "x-[-1]" : undefined}
    />
  );
}
