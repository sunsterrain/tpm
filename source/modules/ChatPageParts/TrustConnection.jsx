import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import {
  TRUST_CONNECTION_EXPIRED_ERRORS,
  handlePathBody,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import {
  WARNING_NOTICE_CLASS,
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { FormLabel } from "../components/ui/FormLabel.jsx";
import { FormTitle } from "../components/ui/FormTitle.jsx";
import { TextLinkButton } from "../components/ui/TextLinkButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useId, useRef, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { WarningAlert } from "../components/blocks/WarningAlert.jsx";
export function TrustConnection({
  maskedEmail,
  connectionType,
  connectionName,
  onVerified,
  onStartOver,
}) {
  const { _: _10 } = useLingui();
  const [code, setValue] = useState("");
  const [readOnly, setReadOnly] = useState(false);
  const [flag, setFlag] = useState(false);
  const [text, setText] = useState("");
  const [text2, setText2] = useState("");
  const [flag2, setFlag2] = useState(false);
  const styledTextInputRef = useRef(null);
  const id = useId();
  const id2 = useId();
  const id3 = useId();
  const text3 = _10({
    id: "fWsBTs" /* Something went wrong. Please try again. */,
  });
  const _10Result =
    connectionType === "sso"
      ? _10({
          id: "YEOVrT" /* SAML SSO */,
        })
      : _10({
          id: "b_j06W" /* OAuth */,
        });
  const _ = code.length === 8 && !readOnly && !flag;
  useEffect(() => {
    styledTextInputRef.current?.focus();
  }, []);
  const updateText = ({ json }) => {
    if (TRUST_CONNECTION_EXPIRED_ERRORS.includes(json?.error)) {
      setFlag2(true);
    }
    setText(json?.userMessage || text3);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (_) {
      setReadOnly(true);
      setText("");
      setText2("");
      try {
        const handlePathBodyResult = await handlePathBody({
          path: "/verify",
          body: {
            code,
          },
        });
        if (!handlePathBodyResult.ok) {
          updateText(handlePathBodyResult);
          styledTextInputRef.current?.select();
          setReadOnly(false);
          return;
        }
        onVerified({
          redirectPath: handlePathBodyResult.json.redirectPath || null,
          mfaRequired: !!handlePathBodyResult.json.mfaRequired,
        });
      } catch (error) {
        console.error(error);
        setText(text3);
        setReadOnly(false);
      }
    }
  };
  const handleClick = async () => {
    setFlag(true);
    setText("");
    setText2("");
    try {
      const handlePathBodyResult = await handlePathBody({
        path: "/send",
        body: {},
      });
      if (!handlePathBodyResult.ok) {
        updateText(handlePathBodyResult);
        return;
      }
      setValue("");
      setText2(
        _10({
          id: "ATIgpm" /* We sent a new code. The previous code no longer works. */,
        }),
      );
      styledTextInputRef.current?.focus();
    } catch (error) {
      console.error(error);
      setText(text3);
    } finally {
      setFlag(false);
    }
  };
  return (
    <Stack data-element-id="login-connection-trust-panel" my="4">
      <Row mb="4" align="start" gap="3">
        <ShieldIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"
          aria-hidden="true"
        />
        <FormTitle>
          <Trans id="6uNoaV" /* Confirm it's you */ />
        </FormTitle>
      </Row>
      {flag2 ? (
        <div>
          <WarningAlert className={joinClassNames(WARNING_NOTICE_CLASS)}>
            <span>{text}</span>
          </WarningAlert>
          <ThemedButton
            data-element-id="login-connection-trust-start-over-button"
            className="mt-4 !h-11 w-full !text-sm"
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
            id={id2}
            mb="2"
            className={joinClassNames(MUTED_TEXT_CLASS)}
          >
            <Trans
              id="Q_P2Af"
              /* This is your first sign-in with <0>{connectionName}</0> ({connectionKind}). To keep your a... */ values={{
                connectionName,
                connectionKind: _10Result,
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
            aria-describedby={text ? `${id2} ${id3}` : id2}
            aria-invalid={!!text || undefined}
            className="font-mono tracking-widest"
            value={code}
            readOnly={readOnly}
            onChange={(event) =>
              setValue(event.target.value.replace(/\D/g, "").slice(0, 8))
            }
          />
          <Column align="start">
            <TextLinkButton
              type="button"
              data-element-id="login-connection-trust-resend-button"
              className="-my-2.5 py-2.5"
              onClick={handleClick}
              disabled={flag || readOnly}
            >
              <Trans id="YQG-gM" /* Send a new code */ />
            </TextLinkButton>
          </Column>
          <div aria-live="polite">
            {text ? (
              <Row
                id={id3}
                role="alert"
                align="start"
                gap="2"
                mt="2"
                className={joinClassNames(ERROR_NOTICE_CLASS)}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <Stack minZero grow>
                  {text}
                </Stack>
              </Row>
            ) : null}
            {text2 && !text ? (
              <Stack mt="2" className={joinClassNames(MUTED_TEXT_CLASS)}>
                {text2}
              </Stack>
            ) : null}
          </div>
          <Column mt="2" gap="2">
            <ThemedButton
              data-element-id="login-connection-trust-submit-button"
              type="submit"
              theme="slate"
              className="w-full !h-11 !text-sm"
              disabled={!_}
            >
              {readOnly ? <LoadingSpinner /> : null}
              <Trans id="xGVfLh" /* Continue */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-connection-trust-cancel-button"
              theme="transparent"
              className="w-full !h-11 !text-sm"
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
