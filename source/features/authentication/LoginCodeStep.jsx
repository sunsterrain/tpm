import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import {
  LoginEmailDisplay,
  LoginCodeInput,
  LoginCancelCodeButton,
} from "./CloudLoginFormElements.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { BoldErrorMessage } from "../../shared/ui/layout/BoldErrorMessage.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { CompactPrimaryButton } from "./ui/CompactPrimaryButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";

export function LoginCodeStep({
  email,
  codeInputRef,
  isSubmitting,
  loginCode,
  setLoginCode,
  verifyLogin,
  useAltLogin,
  setUseAltLogin,
  setIsCodeSent,
  errorMessage,
}) {
  return (
    <div>
      <Stack my="4">
        <div>
          <Trans
            id="oVltH4" /* We've sent a code to your email. Please check your inbox (or spam folder) and enter the co... */
          />
        </div>
        <LoginEmailDisplay>{email}</LoginEmailDisplay>
        <Stack my="1" weight="semibold">
          <Trans id="B9mcRt" /* Enter the code here: */ />
        </Stack>
        <LoginCodeInput
          data-element-id="login-code-input"
          ref={codeInputRef}
          type="text"
          disabled={isSubmitting}
          placeholder="XXXXXXXX"
          value={loginCode}
          onChange={(event) => setLoginCode(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              verifyLogin();
            }
          }}
        />
      </Stack>
      {useAltLogin ? null : (
        <Stack textSize="xs">
          <Trans
            id="4-9ATe"
            /* Don't see the email? Check your spam folder. If you have problem receiving emails from our... */ components={{
              0: (
                <LinkButton
                  data-element-id="login-alternative-method-button"
                  weight="medium"
                  onClick={() => {
                    setUseAltLogin(true);
                    setIsCodeSent(false);
                  }}
                />
              ),
            }}
          />
        </Stack>
      )}
      {errorMessage && <BoldErrorMessage textAlign="center">{errorMessage}</BoldErrorMessage>}
      <CenteredRow my="4" gap="2">
        <CompactPrimaryButton
          data-element-id="login-verify-code-button"
          onClick={verifyLogin}
          disabled={isSubmitting || !loginCode}
        >
          {isSubmitting ? <LoadingSpinner /> : null}
          <Trans id="hQRttt" /* Submit */ />
        </CompactPrimaryButton>
        <LoginCancelCodeButton
          data-element-id="login-cancel-code-button"
          onClick={() => setIsCodeSent(false)}
          disabled={isSubmitting}
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </LoginCancelCodeButton>
      </CenteredRow>
    </div>
  );
}
