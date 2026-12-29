import { List } from "../../shared/ui/List.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextLinkProps } from "../../shared/ui/TextLink.tsx";

export function SharedLinksTypeList(props: StackProps) {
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

export function SharedLinkOpenButton(props: TextLinkProps) {
  return (
    <TextLink
      variant="linkSoft"
      weight="semibold"
      className="disabled:pointer-events-none disabled:text-gray-400"
      {...props}
    />
  );
}
