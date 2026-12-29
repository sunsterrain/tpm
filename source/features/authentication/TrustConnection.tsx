import { Text } from "../../shared/ui/Text.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { TRUST_CONNECTION_EXPIRED_ERRORS } from "./authenticationConstants.ts";
import { requestConnectionTrust } from "./requestConnectionTrust.ts";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { FormTitle } from "../../shared/ui/FormTitle.tsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useId, useRef, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.tsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";
import { TrustShieldIcon } from "./ui/TrustShieldIcon.tsx";
import type { MouseEvent, SubmitEvent } from "react";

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
  const genericErrorText = translate({
    id: "fWsBTs" /* Something went wrong. Please try again. */,
  });
  const connectionKind =
    connectionType === "sso"
      ? translate({
          id: "YEOVrT" /* SAML SSO */,
        })
      : translate({
          id: "b_j06W" /* OAuth */,
        });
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
      setResendNotice(
        translate({
          id: "ATIgpm" /* We sent a new code. The previous code no longer works. */,
        }),
      );
      codeInputRef.current?.focus();
    } catch (error) {
      console.error(error);
      setErrorMessage(genericErrorText);
    } finally {
      setIsResending(false);
    }
  };
  return (
    <Stack data-element-id="login-connection-trust-panel" my="4">
      <Row mb="4" align="start" gap="3">
        <TrustShieldIcon aria-hidden="true" />
        <FormTitle>
          <Trans id="6uNoaV" /* Confirm it's you */ />
        </FormTitle>
      </Row>
      {isExpired ? (
        <div>
          <WarningAlert>
            <span>{errorMessage}</span>
          </WarningAlert>
          <ThemedButton
            data-element-id="login-connection-trust-start-over-button"
            fullWidth
            text="sm"
            height="11"
            mt="4"
            theme="slate"
            onClick={onStartOver}
          >
            <Trans id="i88wdJ" /* Start over */ />
          </ThemedButton>
        </div>
      ) : (
        <Column
          as="form"
          data-element-id="login-connection-trust-form"
          onSubmit={handleSubmit}
          noValidate={true}
          gap="2"
        >
          <Paragraph id={descriptionID} mb="2" look="muted">
            <Trans
              id="Q_P2Af"
              /* This is your first sign-in with <0>{connectionName}</0> ({connectionKind}). To keep your a... */ values={{
                connectionName,
                connectionKind,
                maskedEmail,
              }}
              components={{
                0: <Text as="strong" tone="strong" weight="semibold" breakWords />,
                1: <Text as="strong" tone="strong" weight="semibold" breakAll />,
              }}
            />
          </Paragraph>
          <FormLabel htmlFor={id}>
            <Trans id="4rEOLU" /* Code from the email */ />
          </FormLabel>
          <StyledTextInput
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
          <Column align="start">
            <TextLinkButton
              type="button"
              data-element-id="login-connection-trust-resend-button"
              py="2.5"
              my="-2.5"
              onClick={resendEmail}
              disabled={isResending || readOnly}
            >
              <Trans id="YQG-gM" /* Send a new code */ />
            </TextLinkButton>
          </Column>
          <div aria-live="polite">
            {errorMessage ? (
              <Row id={errorID} role="alert" align="start" gap="2" mt="2" surface="errorNotice">
                <InlineWarningIcon />
                <Stack minZero grow>
                  {errorMessage}
                </Stack>
              </Row>
            ) : null}
            {resendNotice && !errorMessage ? (
              <Stack mt="2" tone="body" textSize="sm">
                {resendNotice}
              </Stack>
            ) : null}
          </div>
          <Column mt="2" gap="2">
            <ThemedButton
              data-element-id="login-connection-trust-submit-button"
              type="submit"
              theme="slate"
              fullWidth
              text="sm"
              height="11"
              disabled={!canSubmit}
            >
              {readOnly ? <LoadingSpinner /> : null}
              <Trans id="xGVfLh" /* Continue */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-connection-trust-cancel-button"
              theme="transparent"
              fullWidth
              text="sm"
              height="11"
              onClick={onStartOver}
              disabled={readOnly}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ThemedButton>
          </Column>
        </Column>
      )}
    </Stack>
  );
}
