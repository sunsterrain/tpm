import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

export function CloudLoginCaptchaPopupButton(props: ComponentProps<typeof LinkButton>) {
  return <LinkButton weight="medium" fullWidth scale="sm" align="center" {...props} />;
}
