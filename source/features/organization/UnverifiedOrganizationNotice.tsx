import { Text } from "../../shared/ui/Text.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { MailIcon } from "../../shared/icons/MailIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import type { MouseEvent } from "react";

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
    <Row role="alert" align="start" gap="2" my="3" surface="warningNotice">
      <MailIcon size="4" noShrink mt="0.5" />
      <Stack minZero grow>
        {unverifiedOrg.verificationEmailSent ? (
          <Trans
            id="A1e7aR"
            /* A new verification email has been sent to <0>{0}</0>. Please check your inbox (and spam fo... */ values={{
              0: unverifiedOrg.maskedAdminEmail,
            }}
            components={{
              0: <Text as="strong" breakWords />,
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
                0: <Text as="strong" breakWords />,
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
