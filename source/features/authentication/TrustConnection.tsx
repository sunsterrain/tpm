import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { TRUST_CONNECTION_EXPIRED_ERRORS } from "./authenticationConstants.ts";
import { requestConnectionTrust } from "./requestConnectionTrust.ts";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { FormTitle } from "../../shared/ui/FormTitle.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useId, useRef, useState, type MouseEvent, type SubmitEvent } from "react";

import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";
import { TrustShieldIcon } from "./ui/TrustShieldIcon.tsx";
import { Notice } from "../../shared/ui/Notice.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface TrustConnectionProps {
  maskedEmail: any;
  connectionType: any;
  connectionName: string;
  onVerified: (value: { redirectPath: any; mfaRequired: boolean }) => void;
  onStartOver: (event: MouseEvent<any>) => void;
}

export function TrustConnection({
  maskedEmail,
  connectionType,
  connectionName,
  onVerified,
  onStartOver,
}: TrustConnectionProps) {
  const { _: translate } = useLingui();
  const [code, setCode] = useState("");
  const [readOnly, setReadOnly] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [resendNotice, setResendNotice] = useState("");
  const [isExpired, setIsExpired] = useState(false);
  const codeInputRef = useRef<HTMLInputElement | null>(null);
  const id = useId();
  const descriptionID = useId();
  const errorID = useId();
  const genericErrorText = translate("Something went wrong. Please try again.");
  const connectionKind = connectionType === "sso" ? translate("SAML SSO") : translate("OAuth");
  const canSubmit = code.length === 8 && !readOnly && !isResending;
  useEffect(() => {
    codeInputRef.current?.focus();
  }, []);
  const showRequestError = ({ json }: { json: any }) => {
    if (TRUST_CONNECTION_EXPIRED_ERRORS.includes(json?.error)) {
      setIsExpired(true);
    }
    setErrorMessage(json?.userMessage || genericErrorText);
  };
  const handleSubmit = async (event: SubmitEvent<any>) => {
    event.preventDefault();
    if (canSubmit) {
      setReadOnly(true);
      setErrorMessage("");
      setResendNotice("");
      try {
        const pathBody = await requestConnectionTrust({
          path: "/verify",
          body: {
            code,
          },
        });
        if (!pathBody.ok) {
          showRequestError(pathBody);
          codeInputRef.current?.select();
          setReadOnly(false);
          return;
        }
        onVerified({
          redirectPath: pathBody.json.redirectPath || null,
          mfaRequired: !!pathBody.json.mfaRequired,
        });
      } catch (error) {
        console.error(error);
        setErrorMessage(genericErrorText);
        setReadOnly(false);
      }
    }
  };
  const resendEmail = async () => {
    setIsResending(true);
    setErrorMessage("");
    setResendNotice("");
    try {
      const pathBody = await requestConnectionTrust({
        path: "/send",
        body: {},
      });
      if (!pathBody.ok) {
        showRequestError(pathBody);
        return;
      }
      setCode("");
      setResendNotice(translate("We sent a new code. The previous code no longer works."));
      codeInputRef.current?.focus();
    } catch (error) {
      console.error(error);
      setErrorMessage(genericErrorText);
    } finally {
      setIsResending(false);
    }
  };
  return (
    <div data-element-id="login-connection-trust-panel" className="my-4">
      <div className="flex items-start mb-4 gap-3">
        <TrustShieldIcon aria-hidden="true" />
        <FormTitle>
          <Trans id="Confirm it's you" />
        </FormTitle>
      </div>
      {isExpired ? (
        <div>
          <WarningAlert>
            <span>{errorMessage}</span>
          </WarningAlert>
          <ThemedButton
            data-element-id="login-connection-trust-start-over-button"
            className="w-full !text-sm !h-11 mt-4"
            theme="slate"
            onClick={onStartOver}
          >
            <Trans id="Start over" />
          </ThemedButton>
        </div>
      ) : (
        <form
          data-element-id="login-connection-trust-form"
          onSubmit={handleSubmit}
          noValidate={true}
          className="flex flex-col gap-2"
        >
          <HelpText id={descriptionID} className="mb-2">
            <Trans
              id="This is your first sign-in with <0>{connectionName}</0> ({connectionKind}). To keep your account safe, we sent a code to <1>{maskedEmail}</1>."
              values={{
                connectionName,
                connectionKind,
                maskedEmail,
              }}
              components={{
                0: <strong className="text-slate-900 dark:text-white font-semibold break-words" />,
                1: <strong className="text-slate-900 dark:text-white font-semibold break-all" />,
              }}
            />
          </HelpText>
          <FormLabel htmlFor={id}>
            <Trans id="Code from the email" />
          </FormLabel>
          <input
            type="text"
            data-element-id="login-connection-trust-code-input"
            ref={codeInputRef}
            id={id}
            name="one-time-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="12345678"
            aria-describedby={errorMessage ? `${descriptionID} ${errorID}` : descriptionID}
            aria-invalid={!!errorMessage || undefined}
            className="font-mono tracking-widest"
            value={code}
            readOnly={readOnly}
            onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 8))}
          />
          <div className="flex flex-col items-start">
            <TextLinkButton
              type="button"
              data-element-id="login-connection-trust-resend-button"
              className="py-2.5 -my-2.5"
              onClick={resendEmail}
              disabled={isResending || readOnly}
            >
              <Trans id="Send a new code" />
            </TextLinkButton>
          </div>
          <div aria-live="polite">
            {errorMessage ? (
              <Notice
                tone="error"
                icon={<InlineWarningIcon />}
                id={errorID}
                role="alert"
                className="mt-2"
              >
                {errorMessage}
              </Notice>
            ) : null}
            {resendNotice && !errorMessage ? (
              <HelpText as="div" className="mt-2">
                {resendNotice}
              </HelpText>
            ) : null}
          </div>
          <div className="flex flex-col mt-2 gap-2">
            <ThemedButton
              data-element-id="login-connection-trust-submit-button"
              type="submit"
              theme="slate"
              className="w-full !text-sm !h-11"
              disabled={!canSubmit}
            >
              {readOnly ? <LoadingSpinner /> : null}
              <Trans id="Continue" />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-connection-trust-cancel-button"
              theme="transparent"
              className="w-full !text-sm !h-11"
              onClick={onStartOver}
              disabled={readOnly}
            >
              <Trans id="Cancel" />
            </ThemedButton>
          </div>
        </form>
      )}
    </div>
  );
}
