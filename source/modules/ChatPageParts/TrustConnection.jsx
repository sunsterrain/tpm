import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import {
  TRUST_CONNECTION_EXPIRED_ERRORS,
  handlePathBody,
} from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  FIELD_TITLE_CLASS,
  WARNING_NOTICE_CLASS,
  MUTED_TEXT_CLASS,
  FIELD_LABEL_CLASS,
  LINK_BUTTON_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
export function TrustConnection({
  maskedEmail,
  connectionType,
  connectionName,
  onVerified,
  onStartOver,
}) {
  let { _: _10 } = useLingui(),
    [value, setValue] = React.useState(""),
    [readOnly, setReadOnly] = React.useState(false),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [text2, setText2] = React.useState(""),
    [flag2, setFlag2] = React.useState(false),
    ref = React.useRef(null),
    value2 = React.useId(),
    value3 = React.useId(),
    value4 = React.useId(),
    text3 = _10({
      id: "fWsBTs",
    }),
    _10Result =
      "sso" === connectionType
        ? _10({
            id: "YEOVrT",
          })
        : _10({
            id: "b_j06W",
          }),
    _ = 8 === value.length && !readOnly && !flag;
  React.useEffect(() => {
    ref.current?.focus();
  }, []);
  let callback = ({ json }) => {
      TRUST_CONNECTION_EXPIRED_ERRORS.includes(json?.error) && setFlag2(true);
      setText(json?.userMessage || text3);
    },
    handleSubmit = async (event) => {
      event.preventDefault();
      if (_) {
        setReadOnly(true);
        setText("");
        setText2("");
        try {
          let handlePathBodyResult = await handlePathBody({
            path: "/verify",
            body: {
              code: value,
            },
          });
          if (!handlePathBodyResult.ok) {
            callback(handlePathBodyResult);
            ref.current?.select();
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
    },
    handleClick = async () => {
      setFlag(true);
      setText("");
      setText2("");
      try {
        let handlePathBodyResult = await handlePathBody({
          path: "/send",
          body: {},
        });
        if (!handlePathBodyResult.ok)
          return void callback(handlePathBodyResult);
        setValue("");
        setText2(
          _10({
            id: "ATIgpm",
          }),
        );
        ref.current?.focus();
      } catch (error) {
        console.error(error);
        setText(text3);
      } finally {
        setFlag(false);
      }
    };
  return (
    <div data-element-id="login-connection-trust-panel" className="my-4">
      <Stack layout="row" align="start" gap="3" className="mb-4">
        <ShieldIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"
          aria-hidden="true"
        />
        <h3 className={FIELD_TITLE_CLASS}>
          <Trans id="6uNoaV" />
        </h3>
      </Stack>
      {flag2 ? (
        <div>
          <div
            role="alert"
            className={joinClassNames(
              WARNING_NOTICE_CLASS,
              "flex items-start gap-2",
            )}
          >
            <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{text}</span>
          </div>
          <ThemedButton
            data-element-id="login-connection-trust-start-over-button"
            className="mt-4 !h-11 w-full !text-sm"
            theme="slate"
            onClick={onStartOver}
          >
            <Trans id="i88wdJ" />
          </ThemedButton>
        </div>
      ) : (
        <form
          data-element-id="login-connection-trust-form"
          onSubmit={handleSubmit}
          noValidate={true}
          className="flex flex-col gap-2"
        >
          <p id={value3} className={joinClassNames(MUTED_TEXT_CLASS, "mb-2")}>
            <Trans
              id="Q_P2Af"
              values={{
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
          </p>
          <label htmlFor={value2} className={FIELD_LABEL_CLASS}>
            <Trans id="4rEOLU" />
          </label>
          <StyledTextInput
            data-element-id="login-connection-trust-code-input"
            ref={ref}
            id={value2}
            name="one-time-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="12345678"
            aria-describedby={text ? `${value3} ${value4}` : value3}
            aria-invalid={!!text || void 0}
            className="font-mono tracking-widest"
            value={value}
            readOnly={readOnly}
            onChange={(event) =>
              setValue(event.target.value.replace(/\D/g, "").slice(0, 8))
            }
          />
          <Stack layout="column" align="start">
            <button
              type="button"
              data-element-id="login-connection-trust-resend-button"
              className={joinClassNames(LINK_BUTTON_CLASS, "-my-2.5 py-2.5")}
              onClick={handleClick}
              disabled={flag || readOnly}
            >
              <Trans id="YQG-gM" />
            </button>
          </Stack>
          <div aria-live="polite">
            {text ? (
              <div
                id={value4}
                role="alert"
                className={joinClassNames(
                  ERROR_NOTICE_CLASS,
                  "mt-2 flex items-start gap-2",
                )}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <Stack grow minZero>
                  {text}
                </Stack>
              </div>
            ) : null}
            {text2 && !text ? (
              <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-2")}>
                {text2}
              </div>
            ) : null}
          </div>
          <Stack layout="column" gap="2" className="mt-2">
            <ThemedButton
              data-element-id="login-connection-trust-submit-button"
              type="submit"
              theme="slate"
              className="w-full !h-11 !text-sm"
              disabled={!_}
            >
              {readOnly ? <LoadingSpinner /> : null}
              <Trans id="xGVfLh" />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-connection-trust-cancel-button"
              theme="transparent"
              className="w-full !h-11 !text-sm"
              onClick={onStartOver}
              disabled={readOnly}
            >
              <Trans id="dEgA5A" />
            </ThemedButton>
          </Stack>
        </form>
      )}
    </div>
  );
}
