import { LoginCodeStep } from "./LoginCodeStep.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { EnvelopeArrowRightIcon } from "../../shared/icons/EnvelopeArrowRightIcon.tsx";
import { KeyVerticalIcon } from "../../shared/icons/KeyVerticalIcon.tsx";
import { CloudLoginCaptcha } from "./CloudLoginCaptcha.tsx";

import { SpacedRule } from "../../shared/ui/common/SpacedRule.tsx";

import { BoldErrorMessage } from "../../shared/ui/layout/BoldErrorMessage.tsx";
import { CompactPrimaryButton } from "./ui/CompactPrimaryButton.tsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.tsx";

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
          <div className="text-xl font-semibold text-center my-4">
            <Trans id="Faster Login with Passkeys" />
          </div>
          <div className="my-4">
            <KeyVerticalIcon className="w-16 h-16 mx-auto text-green-600" />
          </div>
          <div className="text-gray-600 dark:text-gray-300 text-center my-4">
            <Trans id="Add a passkey to your account for faster and more secure login. No more waiting for email codes!" />
          </div>
          <div className="text-center flex items-center justify-center gap-2">
            <ThemedButton
              icon={<KeyVerticalIcon />}
              data-element-id="login-add-passkey-button"
              onClick={createPasskey}
              disabled={isSubmitting}
            >
              <Trans id="Add a Passkey" />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-skip-passkey-button"
              onClick={finishPendingSubmit}
              theme="transparent"
              disabled={isSubmitting}
            >
              <Trans id="Maybe later" />
            </ThemedButton>
          </div>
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
          <div
            className={`my-4 transition-opacity ${isSubmitting ? (loginMethod === "passkey" ? "pointer-events-none" : "") : ""} ${isSubmitting && loginMethod === "passkey" ? "opacity-0" : ""}`}
          >
            {useAltLogin ? (
              <div className="text-sm font-semibold my-2 text-orange-500">
                <Trans id="Using alternative email server. Please enter your email and click send login code again." />
              </div>
            ) : null}
            <div className="my-1 font-semibold">
              {customLabel || (
                <span>
                  <Trans id="Enter your email:" />
                </span>
              )}
            </div>
            <RaisedTextField
              data-element-id="login-email-input"
              ref={inputRef}
              type="email"
              disabled={isSubmitting || !allowChangeEmail}
              placeholder="example@gmail.com"
              className="disabled:text-gray-500 dark:border-zinc-500"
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
              <div className="text-xs text-gray-500 mt-1">
                <Trans id="If you already have an account, this will log you in." />
              </div>
            ) : null}
            <div className="mt-2">
              <CloudLoginCaptcha
                onVerify={handleVerify}
                onOff={handleOff}
                onError={handleError}
                refreshKey={refreshKey}
              />
            </div>
            {errorMessage && (
              <BoldErrorMessage className="text-center">{errorMessage}</BoldErrorMessage>
            )}
            {isSubmitting && loginMethod === "passkey" ? null : (
              <div className="flex items-center justify-center my-4 gap-2">
                <CompactPrimaryButton
                  data-element-id="login-send-email-button"
                  onClick={requestLoginSend}
                  disabled={isSubmitting || isQueued || isWaitingForCaptcha || !email}
                  className="w-full"
                >
                  {isSubmitting || isQueued ? <LoadingSpinner /> : <EnvelopeArrowRightIcon />}
                  {isQueued ? <Trans id="Verifying…" /> : <Trans id="Send Code" />}
                </CompactPrimaryButton>
              </div>
            )}
          </div>
          {showPasskeyOption ? (
            <div
              className={`transition-opacity ${isSubmitting ? (loginMethod === "email" ? "pointer-events-none" : "") : ""} ${isSubmitting && loginMethod === "email" ? "opacity-0" : ""}`}
            >
              <SpacedRule />
              <div className="flex items-center justify-center my-4 gap-2">
                <CompactPrimaryButton
                  data-element-id="login-passkey-button"
                  onClick={() => {
                    cancelQueuedSend();
                    signInWithPasskey();
                  }}
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? <LoadingSpinner /> : <KeyVerticalIcon />}
                  <Trans id="Login with Passkey" />
                </CompactPrimaryButton>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
