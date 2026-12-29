import { LoginCodeStep } from "./LoginCodeStep.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { EnvelopeArrowRightIcon } from "../../shared/icons/EnvelopeArrowRightIcon.tsx";
import { KeyVerticalIcon } from "../../shared/icons/KeyVerticalIcon.tsx";
import { CloudLoginCaptcha } from "./CloudLoginCaptcha.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";

import { SpacedRule } from "../../shared/ui/common/SpacedRule.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { BoldErrorMessage } from "../../shared/ui/layout/BoldErrorMessage.tsx";
import { CompactPrimaryButton } from "./ui/CompactPrimaryButton.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";
import { FasterLoginWithPasskeysSection } from "./CloudLoginFormElements.tsx";
import { useCloudLogin } from "./useCloudLogin.ts";

interface CloudLoginFormProps {
  onLoggedIn: () => void;
  defaultEmail?: any;
  allowChangeEmail?: boolean;
  showPasskeyOption?: boolean;
  customLabel?: string;
}

export function CloudLoginForm({
  onLoggedIn,
  defaultEmail,
  allowChangeEmail = true,
  showPasskeyOption = true,
  customLabel,
}: CloudLoginFormProps) {
  const { i18n } = useLingui();
  const {
    errorMessage,
    email,
    setEmail,
    isCodeSent,
    setIsCodeSent,
    code,
    setCode,
    isSubmitting,
    useAltLogin,
    setUseAltLogin,
    loginMethod,
    isPasskeySuggested,
    refreshKey,
    isWaitingForCaptcha,
    handleOff,
    handleVerify,
    inputRef,
    codeInputRef,
    finishPendingSubmit,
    isQueued,
    cancelQueuedSend,
    requestLoginSend,
    handleError,
    verifyLogin,
    signInWithPasskey,
    createPasskey,
  } = useCloudLogin({ defaultEmail, onLoggedIn, i18n });
  return (
    <div>
      {isPasskeySuggested ? (
        <div>
          <FasterLoginWithPasskeysSection>
            <Trans id="zCP5Au" /* Faster Login with Passkeys */ />
          </FasterLoginWithPasskeysSection>
          <Stack my="4">
            <KeyVerticalIcon size="16" mx="auto" className="text-green-600" />
          </Stack>
          <Box tone="grayLight" textAlign="center" my="4">
            <Trans
              id="xSdr2m" /* Add a passkey to your account for faster and more secure login. No more waiting for email... */
            />
          </Box>
          <CenteredActions gap="2">
            <ThemedButton
              icon={<KeyVerticalIcon />}
              data-element-id="login-add-passkey-button"
              onClick={createPasskey}
              disabled={isSubmitting}
            >
              <Trans id="Dhgw41" /* Add a Passkey */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-skip-passkey-button"
              onClick={finishPendingSubmit}
              theme="transparent"
              disabled={isSubmitting}
            >
              <Trans id="Dd7YLj" /* Maybe later */ />
            </ThemedButton>
          </CenteredActions>
        </div>
      ) : isCodeSent ? (
        <LoginCodeStep
          email={email}
          codeInputRef={codeInputRef}
          isSubmitting={isSubmitting}
          loginCode={code}
          setLoginCode={setCode}
          verifyLogin={verifyLogin}
          useAltLogin={useAltLogin}
          setUseAltLogin={setUseAltLogin}
          setIsCodeSent={setIsCodeSent}
          errorMessage={errorMessage}
        />
      ) : (
        <div>
          <Box
            my="4"
            transition="opacity"
            clickThrough={isSubmitting && loginMethod === "passkey"}
            opacity={isSubmitting && loginMethod === "passkey" ? "none" : undefined}
          >
            {useAltLogin ? (
              <BoldErrorMessage tone="warning">
                <Trans
                  id="UQfGo_" /* Using alternative email server. Please enter your email and click send login code again. */
                />
              </BoldErrorMessage>
            ) : null}
            <Stack my="1" weight="semibold">
              {customLabel || (
                <span>
                  <Trans id="vUqMKV" /* Enter your email: */ />
                </span>
              )}
            </Stack>
            <RaisedTextField
              data-element-id="login-email-input"
              ref={inputRef}
              type="email"
              disabled={isSubmitting || !allowChangeEmail}
              placeholder="example@gmail.com"
              disabledTone="gray"
              lineColor="dark zinc-500"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                cancelQueuedSend();
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && email) {
                  event.preventDefault();
                  requestLoginSend();
                }
              }}
            />
            {allowChangeEmail ? (
              <Stack textSize="xs" tone="captionGray" mt="1">
                <Trans id="sJ6OIn" /* If you already have an account, this will log you in. */ />
              </Stack>
            ) : null}
            <Stack mt="2">
              <CloudLoginCaptcha
                onVerify={handleVerify}
                onOff={handleOff}
                onError={handleError}
                refreshKey={refreshKey}
              />
            </Stack>
            {errorMessage && <BoldErrorMessage textAlign="center">{errorMessage}</BoldErrorMessage>}
            {isSubmitting && loginMethod === "passkey" ? null : (
              <CenteredRow my="4" gap="2">
                <CompactPrimaryButton
                  data-element-id="login-send-email-button"
                  onClick={requestLoginSend}
                  disabled={isSubmitting || isQueued || isWaitingForCaptcha || !email}
                  fullWidth
                >
                  {isSubmitting || isQueued ? <LoadingSpinner /> : <EnvelopeArrowRightIcon />}
                  {isQueued ? (
                    <Trans id="QOq-NN" /* Verifying… */ />
                  ) : (
                    <Trans id="7xHXyX" /* Send Code */ />
                  )}
                </CompactPrimaryButton>
              </CenteredRow>
            )}
          </Box>
          {showPasskeyOption ? (
            <Box
              transition="opacity"
              clickThrough={isSubmitting && loginMethod === "email"}
              opacity={isSubmitting && loginMethod === "email" ? "none" : undefined}
            >
              <SpacedRule />
              <CenteredRow my="4" gap="2">
                <CompactPrimaryButton
                  data-element-id="login-passkey-button"
                  onClick={() => {
                    cancelQueuedSend();
                    signInWithPasskey();
                  }}
                  disabled={isSubmitting}
                  fullWidth
                >
                  {isSubmitting ? <LoadingSpinner /> : <KeyVerticalIcon />}
                  <Trans id="91gK4_" /* Login with Passkey */ />
                </CompactPrimaryButton>
              </CenteredRow>
            </Box>
          ) : null}
        </div>
      )}
    </div>
  );
}
