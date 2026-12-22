import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { MFA_EXPIRED_ERRORS } from "../ChatPage.jsx";
import { MfaCodeForm } from "../account/MfaVerificationForm.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  FIELD_TITLE_CLASS,
  MUTED_TEXT_CLASS,
  WARNING_NOTICE_CLASS,
  LINK_BUTTON_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import {
  isPasskeySupported,
  handlePathBody,
  getMfaErrorMessage,
  getPasskeyErrorCode,
  MFA_OPEN_SECURITY_SESSION_KEY,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "../account/MfaVerificationForm.jsx";
import { useLingui, Trans } from "@lingui/react";
import { startAuthentication } from "@simplewebauthn/browser";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LoginMfaSupportEmailLink } from "../components/Login/LoginMfaSupportEmailLink.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
export function MfaLogin({
  workspaceName,
  adminContactEmail,
  methods,
  onRefreshMethods,
  lostAccessHelp,
  onVerified,
  onStartOver,
}) {
  let { _: _10 } = useLingui(),
    [loading, setLoading] = React.useState(false),
    [state, setState] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    [state2, setState2] = React.useState(null),
    [isDisabled, setIsDisabled] = React.useState(false),
    allowAuthenticator = !methods || methods.includes("totp"),
    [state3, setState3] = React.useState(
      allowAuthenticator ? "totp" : "recovery_code",
    ),
    allowRecoveryCode = !methods || methods.includes("recovery_code"),
    [state4, setState4] = React.useState(allowAuthenticator),
    [_, callback] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [isDisabled2, setIsDisabled2] = React.useState(false),
    [state5, setState5] = React.useState(null);
  MountEffectHook(() => {
    let isPasskeySupportedResult = isPasskeySupported();
    callback(isPasskeySupportedResult);
    setFlag2(true);
    isPasskeySupportedResult &&
      !allowAuthenticator &&
      methods?.includes("passkey") &&
      callback3({
        isAutomatic: true,
      });
  });
  let isMissing = _ && !!methods?.includes("passkey"),
    isMissing2 = isMissing && !allowAuthenticator,
    isMissing3 = isMissing2 && !state4,
    isMissing4 = flag2 && !allowAuthenticator && !isMissing,
    callback2 = ({ json }) => {
      setFlag(MFA_EXPIRED_ERRORS.includes(json?.error));
    },
    callback3 = async ({ isAutomatic = false } = {}) => {
      let startAuthenticationResult;
      setIsDisabled2(true);
      setState5(null);
      setState(null);
      let handlePathBodyResult = await handlePathBody({
        path: "/login/passkey-options",
        body: {},
      });
      if (!handlePathBodyResult.ok) {
        setIsDisabled2(false);
        setState5(
          getMfaErrorMessage({
            json: handlePathBodyResult.json,
          }),
        );
        callback2({
          json: handlePathBodyResult.json,
        });
        handlePathBodyResult.json?.error === "passkey_unavailable_here" &&
          (await onRefreshMethods?.());
        return;
      }
      try {
        startAuthenticationResult = await startAuthentication({
          optionsJSON: handlePathBodyResult.json.options,
        });
      } catch (error) {
        console.error(error);
        setIsDisabled2(false);
        let passkeyErrorCode = getPasskeyErrorCode(error);
        (isAutomatic && passkeyErrorCode.error === "passkey_cancelled") ||
          setState5(
            getMfaErrorMessage({
              json: passkeyErrorCode,
            }),
          );
        return;
      }
      let { ok: ok, json } = await handlePathBody({
        path: "/login/verify",
        body: {
          method: "passkey",
          credential: startAuthenticationResult,
        },
      });
      if (!ok) {
        setIsDisabled2(false);
        setState5(
          getMfaErrorMessage({
            json,
          }),
        );
        callback2({
          json,
        });
        json?.error === "passkey_not_verified" && (await onRefreshMethods?.());
        return;
      }
      onVerified(json);
    },
    matches = state3 === "recovery_code" && !isMissing3,
    isMissing5 = !!lostAccessHelp,
    handleSubmit = async ({ method, code: code2 }) => {
      setLoading(true);
      setState(null);
      setState5(null);
      let { ok: ok, json } = await handlePathBody({
        path: "/login/verify",
        body: {
          method,
          code: code2,
        },
      });
      if (!ok) {
        setState(
          getMfaErrorMessage({
            json,
            method,
          }),
        );
        setFlag(MFA_EXPIRED_ERRORS.includes(json?.error));
        setLoading(false);
        return;
      }
      let recoveryCodesRemaining = json.recoveryCodesRemaining;
      if (typeof recoveryCodesRemaining == "number") {
        setLoading(false);
        setState2({
          ...json,
          recoveryCodesRemaining,
        });
        return;
      }
      onVerified(json);
    },
    callback4 = ({ getNewCodes }) => {
      (setIsDisabled(true),
      getNewCodes &&
        (window.sessionStorage.setItem(
          MFA_OPEN_SECURITY_SESSION_KEY,
          "newCodes",
        ),
        window.location.pathname.startsWith("/admin")))
        ? window.location.assign("/")
        : onVerified(state2);
    };
  if (state2) {
    let recoveryCodesRemaining = state2.recoveryCodesRemaining,
      matches2 = recoveryCodesRemaining <= LOW_RECOVERY_CODES_THRESHOLD;
    return (
      <Stack data-element-id="login-mfa-low-codes-panel" my="4">
        <h3 className={FIELD_TITLE_CLASS}>
          {recoveryCodesRemaining === 0 ? (
            <Trans id="DKqNKj" />
          ) : recoveryCodesRemaining === 1 ? (
            <Trans id="B39-9u" />
          ) : (
            <Trans
              id="YNUvKB"
              values={{
                remaining: recoveryCodesRemaining,
              }}
            />
          )}
        </h3>
        {matches2 ? (
          <Text as="p" mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
            <Trans id="oV0MEr" />
          </Text>
        ) : null}
        {matches2 ? (
          <Stack mt="4" layout="column" gap="2">
            <ThemedButton
              data-element-id="login-mfa-get-new-codes-button"
              className="!h-11 w-full !text-sm"
              theme="slate"
              disabled={isDisabled}
              onClick={() =>
                callback4({
                  getNewCodes: true,
                })
              }
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="xMp41t" />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-mfa-skip-new-codes-button"
              className="!h-11 w-full !text-sm"
              theme="transparent"
              disabled={isDisabled}
              onClick={() =>
                callback4({
                  getNewCodes: false,
                })
              }
            >
              <Trans id="PBxg_E" />
            </ThemedButton>
          </Stack>
        ) : (
          <ThemedButton
            data-element-id="login-mfa-continue-button"
            className="mt-4 !h-11 w-full !text-sm"
            theme="slate"
            disabled={isDisabled}
            onClick={() =>
              callback4({
                getNewCodes: false,
              })
            }
          >
            {isDisabled ? <LoadingSpinner /> : null}
            <Trans id="xGVfLh" />
          </ThemedButton>
        )}
      </Stack>
    );
  }
  return (
    <Stack data-element-id="login-mfa-panel" my="4">
      <Stack mb="4" layout="row" align="start" gap="3">
        <ShieldIcon
          className="mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"
          aria-hidden="true"
        />
        <h3 className={FIELD_TITLE_CLASS}>
          <Trans id="EIU345" />
        </h3>
      </Stack>
      {flag ? (
        <div>
          <Stack
            role="alert"
            layout="row"
            align="start"
            gap="2"
            className={joinClassNames(WARNING_NOTICE_CLASS)}
          >
            <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{state || state5}</span>
          </Stack>
          <ThemedButton
            data-element-id="login-mfa-start-over-button"
            className="mt-4 !h-11 w-full !text-sm"
            theme="slate"
            onClick={onStartOver}
          >
            <Trans id="i88wdJ" />
          </ThemedButton>
        </div>
      ) : allowAuthenticator || flag2 ? (
        isMissing3 ? (
          <Stack
            data-element-id="login-mfa-passkey-panel"
            layout="column"
            gap="2"
          >
            <p className={MUTED_TEXT_CLASS}>
              <Trans id="5yiTFj" />
            </p>
            {allowRecoveryCode ? (
              <Stack layout="column" align="start">
                <button
                  type="button"
                  data-element-id="login-mfa-use-recovery-code-button"
                  className={joinClassNames(
                    LINK_BUTTON_CLASS,
                    "-my-2.5 py-2.5",
                  )}
                  disabled={isDisabled2}
                  onClick={() => {
                    setState5(null);
                    setState4(true);
                  }}
                >
                  <Trans id="8wYUzl" />
                </button>
              </Stack>
            ) : null}
            {state5 ? (
              <Stack
                role="alert"
                layout="row"
                align="start"
                gap="2"
                mt="2"
                className={joinClassNames(ERROR_NOTICE_CLASS)}
              >
                <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <Stack minZero grow>
                  {state5}
                </Stack>
              </Stack>
            ) : null}
            <Stack mt="2" layout="column" gap="2">
              <ThemedButton
                data-element-id="login-mfa-passkey-button"
                theme="slate"
                className="w-full !h-11"
                disabled={isDisabled2}
                onClick={() => callback3()}
              >
                {isDisabled2 ? <LoadingSpinner /> : null}
                {state5 ? <Trans id="KDw4GX" /> : <Trans id="Zdaw40" />}
              </ThemedButton>
              <ThemedButton
                data-element-id="login-mfa-passkey-cancel-button"
                theme="transparent"
                className="w-full !h-11"
                disabled={isDisabled2}
                onClick={onStartOver}
              >
                <Trans id="dEgA5A" />
              </ThemedButton>
            </Stack>
          </Stack>
        ) : (
          <ReactJsxRuntime.Fragment>
            {isMissing4 ? (
              <Text
                as="p"
                data-element-id="login-mfa-passkey-unavailable-note"
                mb="3"
                className={joinClassNames(MUTED_TEXT_CLASS)}
              >
                {_ ? <Trans id="K-21O5" /> : <Trans id="pdEuQi" />}
              </Text>
            ) : null}
            <MfaCodeForm
              data-element-id="login-mfa-form"
              submitLabel={_10({
                id: "sQia9P",
              })}
              showHelp={false}
              allowRecoveryCode={allowRecoveryCode}
              allowAuthenticator={allowAuthenticator}
              onMethodChange={(event) => {
                setState3(event);
                setState5(null);
              }}
              submitTheme="slate"
              fullWidthSubmit={true}
              onSubmit={handleSubmit}
              onCancel={onStartOver}
              extraMethodAction={
                isMissing && (state3 === "totp" || !allowAuthenticator) ? (
                  <Button
                    type="button"
                    data-element-id="login-mfa-use-passkey-button"
                    layout="inlineRow"
                    gap="2"
                    className={joinClassNames("py-1", LINK_BUTTON_CLASS)}
                    disabled={loading || isDisabled2}
                    onClick={() => {
                      if (isMissing2) {
                        setState(null);
                        setState4(false);
                        return;
                      }
                      callback3();
                    }}
                  >
                    {isDisabled2 ? <LoadingSpinner /> : null}
                    <Trans id="IPYRha" />
                  </Button>
                ) : null
              }
              loading={loading}
              disabled={isDisabled2}
              error={state || state5}
              key={state4 ? "code" : "initial"}
            />
          </ReactJsxRuntime.Fragment>
        )
      ) : (
        <div
          data-element-id="login-mfa-checking-methods"
          className="min-h-[9rem]"
        />
      )}
      {!flag && (isMissing5 || matches) ? (
        <p
          data-element-id="login-mfa-lost-access-help"
          className={joinClassNames(
            MUTED_TEXT_CLASS,
            "mt-4 border-t border-slate-200 pt-4 dark:border-white/10",
          )}
        >
          {(() => {
            if (lostAccessHelp === "support")
              return matches ? (
                <Trans
                  id="m5F5Wx"
                  components={{
                    0: (
                      <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />
                    ),
                  }}
                />
              ) : (
                <Trans
                  id="kKArvs"
                  components={{
                    0: (
                      <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />
                    ),
                  }}
                />
              );
            let value = adminContactEmail ? (
              isMissing5 ? (
                <TextLink
                  data-element-id="login-mfa-admin-email-link"
                  variant="linkSoft"
                  weight="medium"
                  className="break-words"
                  href={`mailto:${adminContactEmail}`}
                >
                  {adminContactEmail}
                </TextLink>
              ) : (
                <span className="break-words">{adminContactEmail}</span>
              )
            ) : null;
            return matches ? (
              value && workspaceName ? (
                <Trans
                  id="VcZHlU"
                  values={{
                    workspaceName,
                    adminContact: value,
                  }}
                />
              ) : workspaceName ? (
                <Trans
                  id="o70OqX"
                  values={{
                    workspaceName,
                  }}
                />
              ) : (
                <Trans id="yiBZ1l" />
              )
            ) : value && workspaceName ? (
              <Trans
                id="Uee1f0"
                values={{
                  workspaceName,
                  adminContact: value,
                }}
              />
            ) : workspaceName ? (
              <Trans
                id="qLT4Vz"
                values={{
                  workspaceName,
                }}
              />
            ) : (
              <Trans id="_dz42L" />
            );
          })()}
        </p>
      ) : null}
    </Stack>
  );
}
