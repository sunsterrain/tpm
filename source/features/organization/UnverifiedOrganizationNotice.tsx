import { MailIcon } from "../../shared/icons/MailIcon.tsx";

import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { MouseEvent } from "react";
import { Notice } from "../../shared/ui/Notice.tsx";

interface UnverifiedOrganizationNoticeProps {
  unverifiedOrg: any;
  onResendVerification: (event: MouseEvent<any>) => void;
  isSubmitting: boolean;
}

export function UnverifiedOrganizationNotice({
  unverifiedOrg,
  onResendVerification,
  isSubmitting,
}: UnverifiedOrganizationNoticeProps) {
  return (
    <Notice
      tone="warning"
      icon={<MailIcon className="w-4 h-4 shrink-0 mt-0.5" />}
      role="alert"
      className="my-3"
    >
      {unverifiedOrg.verificationEmailSent ? (
        <Trans
          id="A new verification email has been sent to <0>{0}</0>. Please check your inbox (and spam folder) and click the link to verify."
          values={{
            0: unverifiedOrg.maskedAdminEmail,
          }}
          components={{
            0: <strong className="break-words" />,
          }}
        />
      ) : (
        <>
          <Trans
            id="The admin email for this workspace (<0>{0}</0>) has not been verified yet. Check your inbox for the verification link, or request a new one."
            values={{
              0: unverifiedOrg.maskedAdminEmail,
            }}
            components={{
              0: <strong className="break-words" />,
            }}
          />
          <div className="mt-2">
            <ThemedButton
              data-element-id="org-login-resend-verification-button"
              className="!text-sm !h-10"
              onClick={onResendVerification}
              disabled={isSubmitting}
            >
              {isSubmitting ? <LoadingSpinner /> : null}
              <Trans id="Send verification email" />
            </ThemedButton>
          </div>
        </>
      )}
    </Notice>
  );
}
