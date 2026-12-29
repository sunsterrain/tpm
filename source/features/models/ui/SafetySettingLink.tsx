import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

export function SafetySettingLink(props: ComponentProps<typeof LinkButton>) {
  return (
    <LinkButton variant="linkAuto" className="font-semibold text-xs align-middle" {...props} />
  );
}
