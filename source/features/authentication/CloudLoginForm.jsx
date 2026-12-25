import { LoginCodeStep } from "./LoginCodeStep.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { toast } from "react-hot-toast";
import { startAuthentication } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import Cookies from "js-cookie";
import { changeLocale } from "../../i18n/accountLocale.js";
import { EnvelopeArrowRightIcon } from "../../shared/icons/EnvelopeArrowRightIcon.jsx";
import { KeyVerticalIcon } from "../../shared/icons/KeyVerticalIcon.jsx";
import { registerPasskey } from "../account/registerPasskey.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useCloudToken } from "../account/useCloudToken.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { getAttributionParams } from "../../i18n/Localization.js";
import { CloudLoginCaptcha } from "./CloudLoginCaptcha.jsx";
import { useQueuedSend } from "../account/useQueuedSend.js";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";

import { SpacedRule } from "../../shared/ui/common/SpacedRule.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { BoldErrorMessage } from "../../shared/ui/layout/BoldErrorMessage.jsx";
import { CompactPrimaryButton } from "./ui/CompactPrimaryButton.jsx";
import { RaisedTextField } from "../../shared/ui/fields/RaisedTextField.jsx";
import { FasterLoginWithPasskeysSection } from "./CloudLoginFormElements.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

export function CloudLoginForm({
  onLoggedIn,
  defaultEmail,
  allowChangeEmail = true,
  showPasskeyOption = true,
  customLabel,
}) {
  const { i18n } = useLingui();
  const { notifyTokenChanged } = useCloudToken();
  const [errorMessage, setErrorMessage] = useState(null);
  const [email, setEmail] = useState(defaultEmail);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [useAltLogin, setUseAltLogin] = useState(false);
  const [loginMethod, setLoginMethod] = useState("email");
  const [isPasskeySuggested, setIsPasskeySuggested] = useState(false);
  const isSubmitPendingRef = useRef(false);
  const [cfToken, setCfToken] = useState("");
  const [isCaptchaDisabled, setIsCaptchaDisabled] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isWaitingForCaptcha, setIsWaitingForCaptcha] = useState(false);
  const handleOff = useCallback(() => setIsCaptchaDisabled(true), []);
  const handleVerify = useCallback((token) => {
    setCfToken(token);
    if (token) {
      setIsWaitingForCaptcha(false);
    }
  }, []);
  const isReady = isCaptchaDisabled || !!cfToken;
  const resetCaptcha = () => {
    setIsWaitingForCaptcha(false);
    setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
  };
  const inputRef = useRef(null);
  const codeInputRef = useRef(null);
  const finishPendingSubmit = () => {
    if (isSubmitPendingRef.current) {
      isSubmitPendingRef.current = false;
      notifyTokenChanged?.();
      onLoggedIn?.();
    }
  };
  const finishOnUnmount = useEffectEvent(() => {
    finishPendingSubmit();
  });
  useEffect(
    () => () => {
      finishOnUnmount();
    },
    [],
  );
  useEffect(() => {
    setEmail(defaultEmail);
  }, [defaultEmail]);
  useMountEffect(() => {
    setEmail(defaultEmail);
    setIsCodeSent(false);
    setCode("");
    setErrorMessage(null);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  });
  const handleLogin = async () => {
    if (isReady && email) {
      try {
        setLoginMethod("email");
        setIsSubmitting(true);
        setErrorMessage("");
        const response = await fetch(resolveApiOrigin() + "/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            useAltLogin,
            cfToken,
          }),
        });
        if (response.status >= 400) {
          const responseData = await response.json();
          setErrorMessage(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(somethingWentWrongMessage),
          );
          resetCaptcha();
          setIsSubmitting(false);
          return;
        }
        if (!response.ok) {
          setErrorMessage(i18n._(somethingWentWrongMessage));
          resetCaptcha();
          setIsSubmitting(false);
          return;
        }
        setIsCodeSent(true);
        setCfToken("");
        setTimeout(() => {
          codeInputRef.current.focus();
        }, 100);
      } catch (error) {
        console.error(error);
        setErrorMessage(i18n._(somethingWentWrongMessage));
      }
      resetCaptcha();
      setIsSubmitting(false);
    }
  };
  const defaultEmailRef = useRef("");
  const { isQueued, requestSend, cancelQueuedSend } = useQueuedSend({
    isReady,
    isBusy: isSubmitting || isWaitingForCaptcha,
    send: () => {
      if (email === defaultEmailRef.current) {
        handleLogin();
      }
    },
  });
  const requestLoginSend = () => {
    defaultEmailRef.current = email;
    requestSend();
  };
  const handleError = useCallback(() => {
    setIsWaitingForCaptcha(true);
    cancelQueuedSend();
  }, [cancelQueuedSend]);
  const verifyLogin = async () => {
    try {
      setIsSubmitting(true);
      setErrorMessage("");
      const attributionParams = getAttributionParams();
      const hasAttributionParams = Object.keys(attributionParams).length > 0;
      const response = await fetch(resolveApiOrigin() + "/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          code,
          ...(hasAttributionParams
            ? {
                attribution: attributionParams,
              }
            : {}),
        }),
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsSubmitting(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        setIsSubmitting(false);
        return;
      }
      const responseData = await response.json();
      Cookies.set("typingmindcloud_token", responseData.token, {
        expires: 180,
        sameSite: "lax",
        secure: true,
      });
      await changeLocale(responseData.locale);
      isSubmitPendingRef.current = true;
      if (responseData.suggestPasskey) {
        setIsPasskeySuggested(true);
        setIsSubmitting(false);
        return;
      }
      finishPendingSubmit();
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(somethingWentWrongMessage));
    }
    setIsSubmitting(false);
  };
  const handleChangeLocale = async () => {
    try {
      let passkeyResponse;
      setLoginMethod("passkey");
      setIsSubmitting(true);
      const response = await fetch(resolveApiOrigin() + "/api/cloud/account/passkeys/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
      });
      if (!response.ok) {
        toast.error(
          CoreI18n._({
            id: "ayDRyv" /* Failed to initiate passkey login. */,
          }),
        );
        setIsSubmitting(false);
        return;
      }
      const optionsJSON = await response.json();
      try {
        passkeyResponse = await startAuthentication({
          optionsJSON,
        });
      } catch (error) {
        console.error("passkey login failed", error.name);
        setIsSubmitting(false);
        if (error.name === "InvalidStateError")
          toast.error(
            CoreI18n._({
              id: "EhM3Oo" /* No passkey found for this account. Please use email login. */,
            }),
          );
        else if (!(error.name === "NotAllowedError")) {
          toast.error(
            CoreI18n._({
              id: "ajVxC-" /* Unable to login with passkey. Please try other options. */,
            }),
          );
          captureException(error);
        }
        return;
      }
      const verifyResponse = await fetch(
        resolveApiOrigin() + "/api/cloud/account/passkeys/verify-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          body: JSON.stringify({
            credential: passkeyResponse,
            challenge: optionsJSON.challenge,
          }),
        },
      );
      const responseData = await verifyResponse.json();
      if (!verifyResponse.ok) {
        toast.error(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) ||
            CoreI18n._({
              id: "ajVxC-" /* Unable to login with passkey. Please try other options. */,
            }),
        );
        setIsSubmitting(false);
        return;
      }
      Cookies.set("typingmindcloud_token", responseData.token, {
        expires: 180,
        sameSite: "lax",
        secure: true,
      });
      await changeLocale(responseData.locale);
      onLoggedIn?.();
    } catch (error) {
      toast.error(
        CoreI18n._({
          id: "ajVxC-" /* Unable to login with passkey. Please try other options. */,
        }),
      );
      setIsSubmitting(false);
      captureException(error);
    }
  };
  const createPasskey = async () => {
    try {
      setIsSubmitting(true);
      await registerPasskey();
      setIsSubmitting(false);
      toast.success(
        CoreI18n._({
          id: "6S1Z-G" /* Passkey created successfully. */,
        }),
      );
      finishPendingSubmit();
    } catch (error) {
      console.log("error", error);
      toast.error(
        handleI18nMessage({
          i18n,
          message: error.message,
        }) ||
          CoreI18n._({
            id: "a5ufwY" /* Failed to create passkey. */,
          }),
      );
      setIsSubmitting(false);
    }
  };
  return (
    <div>
      {isPasskeySuggested ? (
        <div>
          <FasterLoginWithPasskeysSection>
            <Trans id="zCP5Au" /* Faster Login with Passkeys */ />
          </FasterLoginWithPasskeysSection>
          <Stack my="4">
            <KeyVerticalIcon className="w-16 h-16 mx-auto text-green-600" />
          </Stack>
          <Box tone="grayLight" textAlign="center" my="4">
            <Trans
              id="xSdr2m" /* Add a passkey to your account for faster and more secure login. No more waiting for email... */
            />
          </Box>
          <CenteredActions gap="2">
            <ThemedButton
              data-element-id="login-add-passkey-button"
              onClick={createPasskey}
              disabled={isSubmitting}
            >
              <KeyVerticalIcon />
              <span>
                <Trans id="Dhgw41" /* Add a Passkey */ />
              </span>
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
              className="dark:border-zinc-500"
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
                    handleChangeLocale();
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
