import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { WARNING_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.ts";
import { MailIcon } from "../../shared/icons/MailIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

export function UnverifiedOrganizationNotice({
  unverifiedOrg,
  onResendVerification,
  isSubmitting,
}) {
  return (
    <Row role="alert" align="start" gap="2" my="3" className={joinClassNames(WARNING_NOTICE_CLASS)}>
      <MailIcon className="mt-0.5 h-4 w-4 shrink-0" />
      <Stack minZero grow>
        {unverifiedOrg.verificationEmailSent ? (
          <Trans
            id="A1e7aR"
            /* A new verification email has been sent to <0>{0}</0>. Please check your inbox (and spam fo... */ values={{
              0: unverifiedOrg.maskedAdminEmail,
            }}
            components={{
              0: <strong className="break-words" />,
            }}
          />
        ) : (
          <>
            <Trans
              id="5hlKro"
              /* The admin email for this workspace (<0>{0}</0>) has not been verified yet. Check your inbo... */ values={{
                0: unverifiedOrg.maskedAdminEmail,
              }}
              components={{
                0: <strong className="break-words" />,
              }}
            />
            <Stack mt="2">
              <ThemedButton
                data-element-id="org-login-resend-verification-button"
                text="sm"
                height="10"
                onClick={onResendVerification}
                disabled={isSubmitting}
              >
                {isSubmitting ? <LoadingSpinner /> : null}
                <Trans id="IN-NvY" /* Send verification email */ />
              </ThemedButton>
            </Stack>
          </>
        )}
      </Stack>
    </Row>
  );
}
