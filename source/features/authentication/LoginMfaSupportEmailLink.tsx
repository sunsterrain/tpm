import { TextLink } from "../../shared/ui/TextLink.tsx";
import type { TextLinkProps } from "../../shared/ui/TextLink.tsx";

export function LoginMfaSupportEmailLink(props: TextLinkProps) {
  return (
    <TextLink
      data-element-id="login-mfa-support-email-link"
      variant="linkSoft"
      weight="medium"
      className="break-words"
      {...props}
    />
  );
}
