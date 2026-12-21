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
export function TrustConnection({
  maskedEmail,
  connectionType,
  connectionName,
  onVerified,
  onStartOver,
}) {
  let { _: i } = useLingui(),
    [r, l] = React.useState(""),
    [readOnly, setReadOnly] = React.useState(false),
    [c, u] = React.useState(false),
    [m, x] = React.useState(""),
    [p, f] = React.useState(""),
    [b, j] = React.useState(false),
    v = React.useRef(null),
    w = React.useId(),
    y = React.useId(),
    k = React.useId(),
    N = i({
      id: "fWsBTs",
    }),
    C =
      "sso" === connectionType
        ? i({
            id: "YEOVrT",
          })
        : i({
            id: "b_j06W",
          }),
    _ = 8 === r.length && !readOnly && !c;
  React.useEffect(() => {
    v.current?.focus();
  }, []);
  let O = ({ json }) => {
      TRUST_CONNECTION_EXPIRED_ERRORS.includes(json?.error) && j(true);
      x(json?.userMessage || N);
    },
    S = async (e) => {
      e.preventDefault();
      if (_) {
        setReadOnly(true);
        x("");
        f("");
        try {
          let e = await handlePathBody({
            path: "/verify",
            body: {
              code: r,
            },
          });
          if (!e.ok) {
            O(e);
            v.current?.select();
            setReadOnly(false);
            return;
          }
          onVerified({
            redirectPath: e.json.redirectPath || null,
            mfaRequired: !!e.json.mfaRequired,
          });
        } catch (error) {
          console.error(error);
          x(N);
          setReadOnly(false);
        }
      }
    },
    L = async () => {
      u(true);
      x("");
      f("");
      try {
        let e = await handlePathBody({
          path: "/send",
          body: {},
        });
        if (!e.ok) return void O(e);
        l("");
        f(
          i({
            id: "ATIgpm",
          }),
        );
        v.current?.focus();
      } catch (error) {
        console.error(error);
        x(N);
      } finally {
        u(false);
      }
    };
  return (
    <div data-element-id="login-connection-trust-panel" className="my-4">
      <div className="mb-4 flex items-start gap-3">
        <ShieldIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"
          aria-hidden="true"
        />
        <h3 className={FIELD_TITLE_CLASS}>
          <Trans id="6uNoaV" />
        </h3>
      </div>
      {b ? (
        <div>
          <div
            role="alert"
            className={joinClassNames(
              WARNING_NOTICE_CLASS,
              "flex items-start gap-2",
            )}
          >
            <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{m}</span>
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
          onSubmit={S}
          noValidate={true}
          className="flex flex-col gap-2"
        >
          <p id={y} className={joinClassNames(MUTED_TEXT_CLASS, "mb-2")}>
            <Trans
              id="Q_P2Af"
              values={{
                connectionName,
                connectionKind: C,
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
          <label htmlFor={w} className={FIELD_LABEL_CLASS}>
            <Trans id="4rEOLU" />
          </label>
          <StyledTextInput
            data-element-id="login-connection-trust-code-input"
            ref={v}
            id={w}
            name="one-time-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="12345678"
            aria-describedby={m ? `${y} ${k}` : y}
            aria-invalid={!!m || void 0}
            className="font-mono tracking-widest"
            value={r}
            readOnly={readOnly}
            onChange={(e) => l(e.target.value.replace(/\D/g, "").slice(0, 8))}
          />
          <div className="flex flex-col items-start">
            <button
              type="button"
              data-element-id="login-connection-trust-resend-button"
              className={joinClassNames(LINK_BUTTON_CLASS, "-my-2.5 py-2.5")}
              onClick={L}
              disabled={c || readOnly}
            >
              <Trans id="YQG-gM" />
            </button>
          </div>
          <div aria-live="polite">
            {m ? (
              <div
                id={k}
                role="alert"
                className={joinClassNames(
                  ERROR_NOTICE_CLASS,
                  "mt-2 flex items-start gap-2",
                )}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="min-w-0 flex-1">{m}</div>
              </div>
            ) : null}
            {p && !m ? (
              <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-2")}>
                {p}
              </div>
            ) : null}
          </div>
          <div className="mt-2 flex flex-col gap-2">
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
          </div>
        </form>
      )}
    </div>
  );
}
