import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { TRUST_CONNECTION_EXPIRED_ERRORS } from "./authenticationConstants.js";
import { requestConnectionTrust } from "./requestConnectionTrust.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  WARNING_NOTICE_CLASS,
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { FormTitle } from "../../shared/ui/FormTitle.jsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useId, useRef, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.jsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.jsx";
import { TrustShieldIcon } from "../../shared/ui/icons/TrustShieldIcon.jsx";

export function TrustConnection({
  maskedEmail,
  connectionType,
  connectionName,
  onVerified,
  onStartOver,
}) {
  const { _: translate } = useLingui();
  const [code, setCode] = useState("");
  const [readOnly, setReadOnly] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [resendNotice, setResendNotice] = useState("");
  const [isExpired, setIsExpired] = useState(false);
  const styledTextInputRef = useRef(null);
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
  const _ = code.length === 8 && !readOnly && !isResending;
  useEffect(() => {
    styledTextInputRef.current?.focus();
  }, []);
  const updateText = ({ json }) => {
    if (TRUST_CONNECTION_EXPIRED_ERRORS.includes(json?.error)) {
      setIsExpired(true);
    }
    setErrorMessage(json?.userMessage || genericErrorText);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (_) {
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
          updateText(pathBody);
          styledTextInputRef.current?.select();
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
  const handleClick = async () => {
    setIsResending(true);
    setErrorMessage("");
    setResendNotice("");
    try {
      const pathBody = await requestConnectionTrust({
        path: "/send",
        body: {},
      });
      if (!pathBody.ok) {
        updateText(pathBody);
        return;
      }
      setCode("");
      setResendNotice(
        translate({
          id: "ATIgpm" /* We sent a new code. The previous code no longer works. */,
        }),
      );
      styledTextInputRef.current?.focus();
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
          <WarningAlert className={joinClassNames(WARNING_NOTICE_CLASS)}>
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
          <Paragraph
            id={descriptionID}
            mb="2"
            className={joinClassNames(MUTED_TEXT_CLASS)}
          >
            <Trans
              id="Q_P2Af"
              /* This is your first sign-in with <0>{connectionName}</0> ({connectionKind}). To keep your a... */ values={{
                connectionName,
                connectionKind,
                maskedEmail,
              }}
              components={{
                0: (
                  <strong className="break-words font-semibold text-slate-900 dark:text-white" />
                ),
                1: (
                  <strong className="break-all font-semibold text-slate-900 dark:text-white" />
                ),
              }}
            />
          </Paragraph>
          <FormLabel htmlFor={id}>
            <Trans id="4rEOLU" /* Code from the email */ />
          </FormLabel>
          <StyledTextInput
            data-element-id="login-connection-trust-code-input"
            ref={styledTextInputRef}
            id={id}
            name="one-time-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="12345678"
            aria-describedby={
              errorMessage ? `${descriptionID} ${errorID}` : descriptionID
            }
            aria-invalid={!!errorMessage || undefined}
            className="font-mono tracking-widest"
            value={code}
            readOnly={readOnly}
            onChange={(event) =>
              setCode(event.target.value.replace(/\D/g, "").slice(0, 8))
            }
          />
          <Column align="start">
            <TextLinkButton
              type="button"
              data-element-id="login-connection-trust-resend-button"
              className="-my-2.5 py-2.5"
              onClick={handleClick}
              disabled={isResending || readOnly}
            >
              <Trans id="YQG-gM" /* Send a new code */ />
            </TextLinkButton>
          </Column>
          <div aria-live="polite">
            {errorMessage ? (
              <Row
                id={errorID}
                role="alert"
                align="start"
                gap="2"
                mt="2"
                className={joinClassNames(ERROR_NOTICE_CLASS)}
              >
                <InlineWarningIcon />
                <Stack minZero grow>
                  {errorMessage}
                </Stack>
              </Row>
            ) : null}
            {resendNotice && !errorMessage ? (
              <Stack mt="2" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
              disabled={!_}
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
