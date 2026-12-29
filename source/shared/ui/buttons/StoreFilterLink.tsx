import { LinkButton } from "../LinkButton.tsx";
import type { ComponentProps } from "react";

export function StoreFilterLink(props: ComponentProps<typeof LinkButton>) {
  return <LinkButton variant="linkAuto" weight="semibold" layout="rowCenter" gap="2" {...props} />;
}
