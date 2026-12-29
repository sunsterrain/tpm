import { Text } from "../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";

import type { TextLinkProps } from "../../shared/ui/TextLink.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import type { ReactNode } from "react";

function LoginMfaSupportEmailLink(props: TextLinkProps) {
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

interface LostAccessHelpMessageProps {
  lostAccessHelp: any;
  hasLostAccessHelp: boolean;
  isRecoveryCodeEvent: boolean;
  adminContactEmail: ReactNode;
  workspaceName: string;
}

/** Who to ask for help when the second factor is lost. */
export function LostAccessHelpMessage({
  lostAccessHelp,
  hasLostAccessHelp,
  isRecoveryCodeEvent,
  adminContactEmail,
  workspaceName,
}: LostAccessHelpMessageProps) {
  if (lostAccessHelp === "support")
    return isRecoveryCodeEvent ? (
      <Trans
        id="m5F5Wx"
        /* As the workspace owner, if you've lost your recovery codes too, contact TypingMind support... */ components={{
          0: <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />,
        }}
      />
    ) : (
      <Trans
        id="kKArvs"
        /* Lost access? As the workspace owner, contact TypingMind support at <0>support@typingmind.c... */ components={{
          0: <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />,
        }}
      />
    );
  const adminContact = adminContactEmail ? (
    hasLostAccessHelp ? (
      <TextLink
        data-element-id="login-mfa-admin-email-link"
        variant="linkSoft"
        weight="medium"
        className="break-words"
        href={`mailto:${adminContactEmail}`}
      >
        {adminContactEmail}
      </TextLink>
    ) : (
      <Text breakWords>{adminContactEmail}</Text>
    )
  ) : null;
  if (isRecoveryCodeEvent) {
    if (adminContact && workspaceName) {
      return (
        <Trans
          id="VcZHlU"
          /* If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA:... */ values={{
            workspaceName,
            adminContact,
          }}
        />
      );
    }
    if (workspaceName) {
      return (
        <Trans
          id="o70OqX"
          /* If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA. */ values={{
            workspaceName,
          }}
        />
      );
    }
    return (
      <Trans
        id="yiBZ1l" /* If you've lost your recovery codes too, ask your workspace admin to reset your 2FA. */
      />
    );
  }
  if (adminContact && workspaceName) {
    return (
      <Trans
        id="Uee1f0"
        /* Lost access? Ask an admin of {workspaceName} to reset your 2FA: {adminContact} */ values={{
          workspaceName,
          adminContact,
        }}
      />
    );
  }
  if (workspaceName) {
    return (
      <Trans
        id="qLT4Vz"
        /* Lost access? Ask an admin of {workspaceName} to reset your 2FA. */ values={{
          workspaceName,
        }}
      />
    );
  }
  return <Trans id="_dz42L" /* Lost access? Ask your workspace admin to reset your 2FA. */ />;
}
