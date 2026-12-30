import type { ComponentProps, ReactNode } from "react";
import { Trans } from "@lingui/react";

function LoginMfaSupportEmailLink(props: ComponentProps<"a">) {
  return (
    <a
      data-element-id="login-mfa-support-email-link"
      className="dark:text-blue-400 hover:underline text-blue-600 font-medium break-words"
      {...props}
    />
  );
}

function AdminContact({ email, asLink }: { email: ReactNode; asLink: boolean }) {
  if (!asLink) return <span className="break-words">{email}</span>;
  return (
    <a
      data-element-id="login-mfa-admin-email-link"
      className="dark:text-blue-400 hover:underline text-blue-600 font-medium break-words"
      href={`mailto:${email}`}
    >
      {email}
    </a>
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
        id="As the workspace owner, if you've lost your recovery codes too, contact TypingMind support at <0>support@typingmind.com</0>."
        components={{
          0: <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />,
        }}
      />
    ) : (
      <Trans
        id="Lost access? As the workspace owner, contact TypingMind support at <0>support@typingmind.com</0>."
        components={{
          0: <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />,
        }}
      />
    );
  if (isRecoveryCodeEvent) {
    if (adminContactEmail && workspaceName) {
      return (
        <Trans
          id="If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA: {adminContact}"
          values={{
            workspaceName,
            adminContact: <AdminContact email={adminContactEmail} asLink={hasLostAccessHelp} />,
          }}
        />
      );
    }
    if (workspaceName) {
      return (
        <Trans
          id="If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA."
          values={{
            workspaceName,
          }}
        />
      );
    }
    return (
      <Trans id="If you've lost your recovery codes too, ask your workspace admin to reset your 2FA." />
    );
  }
  if (adminContactEmail && workspaceName) {
    return (
      <Trans
        id="Lost access? Ask an admin of {workspaceName} to reset your 2FA: {adminContact}"
        values={{
          workspaceName,
          adminContact: <AdminContact email={adminContactEmail} asLink={hasLostAccessHelp} />,
        }}
      />
    );
  }
  if (workspaceName) {
    return (
      <Trans
        id="Lost access? Ask an admin of {workspaceName} to reset your 2FA."
        values={{
          workspaceName,
        }}
      />
    );
  }
  return <Trans id="Lost access? Ask your workspace admin to reset your 2FA." />;
}
