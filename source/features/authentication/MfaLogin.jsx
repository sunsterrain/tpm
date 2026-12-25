import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { MFA_EXPIRED_ERRORS } from "./authenticationConstants.js";
import { requestMfaEndpoint } from "./requestMfaEndpoint.js";
import {
  MfaCodeForm,
  isPasskeySupported,
  getMfaErrorMessage,
  getPasskeyErrorCode,
  MFA_OPEN_SECURITY_SESSION_KEY,
  LOW_RECOVERY_CODES_THRESHOLD,
} from "./MfaVerificationForm.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  MUTED_TEXT_CLASS,
  WARNING_NOTICE_CLASS,
  LINK_BUTTON_CLASS,
  ERROR_NOTICE_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { FormTitle } from "../../shared/ui/FormTitle.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { TextLinkButton } from "../../shared/ui/TextLinkButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import { startAuthentication } from "@simplewebauthn/browser";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Button } from "../../shared/ui/Button.jsx";
import { LoginMfaSupportEmailLink } from "./LoginMfaSupportEmailLink.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { WarningAlert } from "../../shared/ui/blocks/WarningAlert.jsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.jsx";
import { TrustShieldIcon } from "../../shared/ui/icons/TrustShieldIcon.jsx";
import { LoginMfaLostAccessHelpMutedText } from "./MfaLoginElements.jsx";

export function MfaLogin({
  workspaceName,
  adminContactEmail,
  methods,
  onRefreshMethods,
  lostAccessHelp,
  onVerified,
  onStartOver,
}) {
  const { _: translate } = useLingui();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSessionExpired, setIsSessionExpired] = useState(false);
  const [json, setJson] = useState(null);
  const [isDisabled, setIsDisabled] = useState(false);
  const allowAuthenticator = !methods || methods.includes("totp");
  const [event, setEvent] = useState(
    allowAuthenticator ? "totp" : "recovery_code",
  );
  const allowRecoveryCode = !methods || methods.includes("recovery_code");
  const [allowAuthenticator2, setAllowAuthenticator] =
    useState(allowAuthenticator);
  const [_, setHasPasskeySupport] = useState(false);
  const [isPasskeySupportChecked, setIsPasskeySupportChecked] = useState(false);
  const [isDisabled2, setIsDisabled2] = useState(false);
  const [mfaErrorMessage, setMfaErrorMessage] = useState(null);
  useMountEffect(() => {
    const isPasskeySupportedResult = isPasskeySupported();
    setHasPasskeySupport(isPasskeySupportedResult);
    setIsPasskeySupportChecked(true);
    if (
      isPasskeySupportedResult &&
      !allowAuthenticator &&
      methods?.includes("passkey")
    ) {
      handleThemedButtonClick({
        isAutomatic: true,
      });
    }
  });
  const isMissing = _ && !!methods?.includes("passkey");
  const isMissing2 = isMissing && !allowAuthenticator;
  const isMissing3 = isMissing2 && !allowAuthenticator2;
  const isMissing4 =
    isPasskeySupportChecked && !allowAuthenticator && !isMissing;
  const updateFlag = ({ json }) => {
    setIsSessionExpired(MFA_EXPIRED_ERRORS.includes(json?.error));
  };
  const handleThemedButtonClick = async ({ isAutomatic = false } = {}) => {
    let startAuthenticationResult;
    setIsDisabled2(true);
    setMfaErrorMessage(null);
    setErrorMessage(null);
    const pathBody = await requestMfaEndpoint({
      path: "/login/passkey-options",
      body: {},
    });
    if (!pathBody.ok) {
      setIsDisabled2(false);
      setMfaErrorMessage(
        getMfaErrorMessage({
          json: pathBody.json,
        }),
      );
      updateFlag({
        json: pathBody.json,
      });
      if (pathBody.json?.error === "passkey_unavailable_here") {
        await onRefreshMethods?.();
      }
      return;
    }
    try {
      startAuthenticationResult = await startAuthentication({
        optionsJSON: pathBody.json.options,
      });
    } catch (error) {
      console.error(error);
      setIsDisabled2(false);
      const passkeyErrorCode = getPasskeyErrorCode(error);
      if (!(isAutomatic && passkeyErrorCode.error === "passkey_cancelled")) {
        setMfaErrorMessage(
          getMfaErrorMessage({
            json: passkeyErrorCode,
          }),
        );
      }
      return;
    }
    const { ok, json } = await requestMfaEndpoint({
      path: "/login/verify",
      body: {
        method: "passkey",
        credential: startAuthenticationResult,
      },
    });
    if (!ok) {
      setIsDisabled2(false);
      setMfaErrorMessage(
        getMfaErrorMessage({
          json,
        }),
      );
      updateFlag({
        json,
      });
      if (json?.error === "passkey_not_verified") {
        await onRefreshMethods?.();
      }
      return;
    }
    onVerified(json);
  };
  const matches = event === "recovery_code" && !isMissing3;
  const hasLostAccessHelp = !!lostAccessHelp;
  const handleSubmit = async ({ method, code }) => {
    setLoading(true);
    setErrorMessage(null);
    setMfaErrorMessage(null);
    const { ok, json } = await requestMfaEndpoint({
      path: "/login/verify",
      body: {
        method,
        code,
      },
    });
    if (!ok) {
      setErrorMessage(
        getMfaErrorMessage({
          json,
          method,
        }),
      );
      setIsSessionExpired(MFA_EXPIRED_ERRORS.includes(json?.error));
      setLoading(false);
      return;
    }
    const recoveryCodesRemaining = json.recoveryCodesRemaining;
    if (typeof recoveryCodesRemaining == "number") {
      setLoading(false);
      setJson({
        ...json,
        recoveryCodesRemaining,
      });
      return;
    }
    onVerified(json);
  };
  const updateIsDisabled = ({ getNewCodes }) => {
    setIsDisabled(true);
    if (getNewCodes) {
      window.sessionStorage.setItem(MFA_OPEN_SECURITY_SESSION_KEY, "newCodes");
    }
    if (getNewCodes && window.location.pathname.startsWith("/admin")) {
      window.location.assign("/");
    } else {
      onVerified(json);
    }
  };
  if (json) {
    const recoveryCodesRemaining = json.recoveryCodesRemaining;
    const matches = recoveryCodesRemaining <= LOW_RECOVERY_CODES_THRESHOLD;
    return (
      <Stack data-element-id="login-mfa-low-codes-panel" my="4">
        <FormTitle>
          {recoveryCodesRemaining === 0 ? (
            <Trans id="DKqNKj" /* You have no recovery codes left */ />
          ) : recoveryCodesRemaining === 1 ? (
            <Trans id="B39-9u" /* You have 1 recovery code left */ />
          ) : (
            <Trans
              id="YNUvKB"
              /* You have {remaining} recovery codes left */ values={{
                remaining: recoveryCodesRemaining,
              }}
            />
          )}
        </FormTitle>
        {matches ? (
          <Paragraph mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
            <Trans
              id="oV0MEr" /* Get new codes so that you always have a way to log in. */
            />
          </Paragraph>
        ) : null}
        {matches ? (
          <Column mt="4" gap="2">
            <ThemedButton
              data-element-id="login-mfa-get-new-codes-button"
              fullWidth
              text="sm"
              height="11"
              theme="slate"
              disabled={isDisabled}
              onClick={() =>
                updateIsDisabled({
                  getNewCodes: true,
                })
              }
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="xMp41t" /* Get new codes */ />
            </ThemedButton>
            <ThemedButton
              data-element-id="login-mfa-skip-new-codes-button"
              fullWidth
              text="sm"
              height="11"
              theme="transparent"
              disabled={isDisabled}
              onClick={() =>
                updateIsDisabled({
                  getNewCodes: false,
                })
              }
            >
              <Trans id="PBxg_E" /* Not now */ />
            </ThemedButton>
          </Column>
        ) : (
          <ThemedButton
            data-element-id="login-mfa-continue-button"
            fullWidth
            text="sm"
            height="11"
            mt="4"
            theme="slate"
            disabled={isDisabled}
            onClick={() =>
              updateIsDisabled({
                getNewCodes: false,
              })
            }
          >
            {isDisabled ? <LoadingSpinner /> : null}
            <Trans id="xGVfLh" /* Continue */ />
          </ThemedButton>
        )}
      </Stack>
    );
  }
  return (
    <Stack data-element-id="login-mfa-panel" my="4">
      <Row mb="4" align="start" gap="3">
        <TrustShieldIcon aria-hidden="true" />
        <FormTitle>
          <Trans id="EIU345" /* Two-factor authentication */ />
        </FormTitle>
      </Row>
      {isSessionExpired ? (
        <div>
          <WarningAlert className={joinClassNames(WARNING_NOTICE_CLASS)}>
            <span>{errorMessage || mfaErrorMessage}</span>
          </WarningAlert>
          <ThemedButton
            data-element-id="login-mfa-start-over-button"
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
      ) : allowAuthenticator || isPasskeySupportChecked ? (
        isMissing3 ? (
          <Column data-element-id="login-mfa-passkey-panel" gap="2">
            <MutedText as="p">
              <Trans id="5yiTFj" /* Use your passkey to finish logging in. */ />
            </MutedText>
            {allowRecoveryCode ? (
              <Column align="start">
                <TextLinkButton
                  type="button"
                  data-element-id="login-mfa-use-recovery-code-button"
                  className="-my-2.5 py-2.5"
                  disabled={isDisabled2}
                  onClick={() => {
                    setMfaErrorMessage(null);
                    setAllowAuthenticator(true);
                  }}
                >
                  <Trans id="8wYUzl" /* Use a recovery code instead */ />
                </TextLinkButton>
              </Column>
            ) : null}
            {mfaErrorMessage ? (
              <Row
                role="alert"
                align="start"
                gap="2"
                mt="2"
                className={joinClassNames(ERROR_NOTICE_CLASS)}
              >
                <InlineWarningIcon />
                <Stack minZero grow>
                  {mfaErrorMessage}
                </Stack>
              </Row>
            ) : null}
            <Column mt="2" gap="2">
              <ThemedButton
                data-element-id="login-mfa-passkey-button"
                theme="slate"
                fullWidth
                height="11"
                disabled={isDisabled2}
                onClick={() => handleThemedButtonClick()}
              >
                {isDisabled2 ? <LoadingSpinner /> : null}
                {mfaErrorMessage ? (
                  <Trans id="KDw4GX" /* Try again */ />
                ) : (
                  <Trans id="Zdaw40" /* Log in with passkey */ />
                )}
              </ThemedButton>
              <ThemedButton
                data-element-id="login-mfa-passkey-cancel-button"
                theme="transparent"
                fullWidth
                height="11"
                disabled={isDisabled2}
                onClick={onStartOver}
              >
                <Trans id="dEgA5A" /* Cancel */ />
              </ThemedButton>
            </Column>
          </Column>
        ) : (
          <>
            {isMissing4 ? (
              <Paragraph
                data-element-id="login-mfa-passkey-unavailable-note"
                mb="3"
                className={joinClassNames(MUTED_TEXT_CLASS)}
              >
                {_ ? (
                  <Trans
                    id="K-21O5" /* Your passkey doesn't work at this web address. Log in at the address where you added it, o... */
                  />
                ) : (
                  <Trans
                    id="pdEuQi" /* Passkeys don't work in this browser or app. Open your workspace in Chrome, Safari, Edge or... */
                  />
                )}
              </Paragraph>
            ) : null}
            <MfaCodeForm
              data-element-id="login-mfa-form"
              submitLabel={translate({
                id: "sQia9P" /* Log in */,
              })}
              showHelp={false}
              allowRecoveryCode={allowRecoveryCode}
              allowAuthenticator={allowAuthenticator}
              onMethodChange={(event) => {
                setEvent(event);
                setMfaErrorMessage(null);
              }}
              submitTheme="slate"
              fullWidthSubmit={true}
              onSubmit={handleSubmit}
              onCancel={onStartOver}
              extraMethodAction={
                isMissing && (event === "totp" || !allowAuthenticator) ? (
                  <Button
                    type="button"
                    data-element-id="login-mfa-use-passkey-button"
                    layout="inlineRow"
                    gap="2"
                    padding="y1"
                    className={joinClassNames(LINK_BUTTON_CLASS)}
                    disabled={loading || isDisabled2}
                    onClick={() => {
                      if (isMissing2) {
                        setErrorMessage(null);
                        setAllowAuthenticator(false);
                        return;
                      }
                      handleThemedButtonClick();
                    }}
                  >
                    {isDisabled2 ? <LoadingSpinner /> : null}
                    <Trans id="IPYRha" /* Use a passkey instead */ />
                  </Button>
                ) : null
              }
              loading={loading}
              disabled={isDisabled2}
              error={errorMessage || mfaErrorMessage}
              key={allowAuthenticator2 ? "code" : "initial"}
            />
          </>
        )
      ) : (
        <div
          data-element-id="login-mfa-checking-methods"
          className="min-h-[9rem]"
        />
      )}
      {!isSessionExpired && (hasLostAccessHelp || matches) ? (
        <LoginMfaLostAccessHelpMutedText
          as="p"
          data-element-id="login-mfa-lost-access-help"
        >
          {(() => {
            if (lostAccessHelp === "support")
              return matches ? (
                <Trans
                  id="m5F5Wx"
                  /* As the workspace owner, if you've lost your recovery codes too, contact TypingMind support... */ components={{
                    0: (
                      <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />
                    ),
                  }}
                />
              ) : (
                <Trans
                  id="kKArvs"
                  /* Lost access? As the workspace owner, contact TypingMind support at <0>support@typingmind.c... */ components={{
                    0: (
                      <LoginMfaSupportEmailLink href="mailto:support@typingmind.com" />
                    ),
                  }}
                />
              );
            const adminContact = adminContactEmail ? (
              hasLostAccessHelp ? (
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
            if (matches) {
              if (adminContact && workspaceName) {
                return (
                  <Trans
                    id="VcZHlU"
                    /* If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA:... */ values={{
                      workspaceName,
                      adminContact,
                    }}
                  />
                );
              }
              if (workspaceName) {
                return (
                  <Trans
                    id="o70OqX"
                    /* If you've lost your recovery codes too, ask an admin of {workspaceName} to reset your 2FA. */ values={{
                      workspaceName,
                    }}
                  />
                );
              }
              return (
                <Trans
                  id="yiBZ1l" /* If you've lost your recovery codes too, ask your workspace admin to reset your 2FA. */
                />
              );
            }
            if (adminContact && workspaceName) {
              return (
                <Trans
                  id="Uee1f0"
                  /* Lost access? Ask an admin of {workspaceName} to reset your 2FA: {adminContact} */ values={{
                    workspaceName,
                    adminContact,
                  }}
                />
              );
            }
            if (workspaceName) {
              return (
                <Trans
                  id="qLT4Vz"
                  /* Lost access? Ask an admin of {workspaceName} to reset your 2FA. */ values={{
                    workspaceName,
                  }}
                />
              );
            }
            return (
              <Trans
                id="_dz42L" /* Lost access? Ask your workspace admin to reset your 2FA. */
              />
            );
          })()}
        </LoginMfaLostAccessHelpMutedText>
      ) : null}
    </Stack>
  );
}
