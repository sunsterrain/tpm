import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { toast } from "react-hot-toast";
import { startAuthentication } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import Cookies from "js-cookie";
import {
  changeLocale,
  AccountLocaleAndAuthIcons,
  KeyVerticalIcon,
} from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { resolveApiOrigin, registerPasskey } from "../ChatUtilities.jsx";
import { useCloudToken } from "./CloudTokenHook.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import "react-dom";
import { getAttributionParams } from "../Localization.jsx";
import { CloudLoginCaptcha as CloudLoginCaptchaView } from "./CloudLoginFormParts/CloudLoginCaptcha.jsx";
const LOGIN_EVENT_REQUEST = "request";
const LOGIN_EVENT_TOKEN_CHANGED = "tokenChanged";
import "./CloudLoginFormParts/handleIsQueuedIsReady.jsx";
import { useQueuedSend } from "./CloudLoginFormParts/handleIsReadyIsBusy.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Field } from "../components/ui/Field.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { SpacedRule } from "../components/common/SpacedRule.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
const messageFWsBTs = {
  id: "fWsBTs" /* Something went wrong. Please try again. */,
};
function CloudLoginForm({
  onLoggedIn,
  defaultEmail,
  allowChangeEmail = true,
  showPasskeyOption = true,
  customLabel,
}) {
  const { i18n } = useLingui();
  const { notifyTokenChanged } = useCloudToken();
  const [_, setErrorMessage] = useState(null);
  const [defaultEmail2, setDefaultEmail2] = useState(defaultEmail);
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [code, setCode] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const [useAltLogin, setUseAltLogin] = useState(false);
  const [text, setText] = useState("email");
  const [isPasskeySuggested, setIsPasskeySuggested] = useState(false);
  const ref = useRef(false);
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
  const inputRef2 = useRef(null);
  const handleClick = () => {
    if (ref.current) {
      ref.current = false;
      notifyTokenChanged?.();
      onLoggedIn?.();
    }
  };
  const finishOnUnmount = useEffectEvent(() => {
    handleClick();
  });
  useEffect(
    () => () => {
      finishOnUnmount();
    },
    [],
  );
  useEffect(() => {
    setDefaultEmail2(defaultEmail);
  }, [defaultEmail]);
  useMountEffect(() => {
    setDefaultEmail2(defaultEmail);
    setIsCodeSent(false);
    setCode("");
    setErrorMessage(null);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  });
  const el = async () => {
    if (isReady && defaultEmail2) {
      try {
        setText("email");
        setIsDisabled(true);
        setErrorMessage("");
        const response = await fetch(resolveApiOrigin() + "/api/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: defaultEmail2,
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
            }) || i18n._(messageFWsBTs),
          );
          resetCaptcha();
          setIsDisabled(false);
          return;
        }
        if (!response.ok) {
          setErrorMessage(i18n._(messageFWsBTs));
          resetCaptcha();
          setIsDisabled(false);
          return;
        }
        setIsCodeSent(true);
        setCfToken("");
        setTimeout(() => {
          inputRef2.current.focus();
        }, 100);
      } catch (error) {
        console.error(error);
        setErrorMessage(i18n._(messageFWsBTs));
      }
      resetCaptcha();
      setIsDisabled(false);
    }
  };
  const defaultEmailRef = useRef("");
  const { isQueued, requestSend, cancelQueuedSend } = useQueuedSend({
    isReady,
    isBusy: isDisabled || isWaitingForCaptcha,
    send: () => {
      if (defaultEmail2 === defaultEmailRef.current) {
        el();
      }
    },
  });
  const handleClick2 = () => {
    defaultEmailRef.current = defaultEmail2;
    requestSend();
  };
  const handleError = useCallback(() => {
    setIsWaitingForCaptcha(true);
    cancelQueuedSend();
  }, [cancelQueuedSend]);
  const handleClick3 = async () => {
    try {
      setIsDisabled(true);
      setErrorMessage("");
      const attributionParams = getAttributionParams();
      const matches = Object.keys(attributionParams).length > 0;
      const response = await fetch(resolveApiOrigin() + "/api/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: defaultEmail2,
          code,
          ...(matches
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
          }) || i18n._(messageFWsBTs),
        );
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(messageFWsBTs));
        setIsDisabled(false);
        return;
      }
      const responseData = await response.json();
      Cookies.set("typingmindcloud_token", responseData.token, {
        expires: 180,
        sameSite: "lax",
        secure: true,
      });
      await changeLocale(responseData.locale);
      ref.current = true;
      if (responseData.suggestPasskey) {
        setIsPasskeySuggested(true);
        setIsDisabled(false);
        return;
      }
      handleClick();
    } catch (error) {
      console.error(error);
      setErrorMessage(i18n._(messageFWsBTs));
    }
    setIsDisabled(false);
  };
  const handleChangeLocale = async () => {
    try {
      let startAuthenticationResult;
      setText("passkey");
      setIsDisabled(true);
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/account/passkeys/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
        },
      );
      if (!response.ok) {
        toast.error(
          CoreI18n._({
            id: "ayDRyv" /* Failed to initiate passkey login. */,
          }),
        );
        setIsDisabled(false);
        return;
      }
      const data = await response.json();
      try {
        startAuthenticationResult = await startAuthentication({
          optionsJSON: data,
        });
      } catch (error) {
        console.error("passkey login failed", error.name);
        setIsDisabled(false);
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
      const response2 = await fetch(
        resolveApiOrigin() + "/api/cloud/account/passkeys/verify-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
          },
          body: JSON.stringify({
            credential: startAuthenticationResult,
            challenge: data.challenge,
          }),
        },
      );
      const responseData = await response2.json();
      if (!response2.ok) {
        toast.error(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) ||
            CoreI18n._({
              id: "ajVxC-" /* Unable to login with passkey. Please try other options. */,
            }),
        );
        setIsDisabled(false);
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
      setIsDisabled(false);
      captureException(error);
    }
  };
  const handleClick4 = async () => {
    try {
      setIsDisabled(true);
      await registerPasskey();
      setIsDisabled(false);
      toast.success(
        CoreI18n._({
          id: "6S1Z-G" /* Passkey created successfully. */,
        }),
      );
      handleClick();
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
      setIsDisabled(false);
    }
  };
  return (
    <div>
      {isPasskeySuggested ? (
        <div>
          <Stack textSize="xl" weight="semibold" textAlign="center" my="4">
            <Trans id="zCP5Au" /* Faster Login with Passkeys */ />
          </Stack>
          <Stack my="4">
            <KeyVerticalIcon className="w-16 h-16 mx-auto text-green-600" />
          </Stack>
          <div className="my-4 text-center text-gray-600 dark:text-gray-300">
            <Trans
              id="xSdr2m" /* Add a passkey to your account for faster and more secure login. No more waiting for email... */
            />
          </div>
          <CenteredActions gap="2">
            <ThemedButton
              data-element-id="login-add-passkey-button"
              onClick={handleClick4}
              disabled={isDisabled}
            >
              <KeyVerticalIcon />
              <span>
                <Trans id="Dhgw41" /* Add a Passkey */ />
              </span>
            </ThemedButton>
            <ThemedButton
              data-element-id="login-skip-passkey-button"
              onClick={handleClick}
              theme="transparent"
              disabled={isDisabled}
            >
              <Trans id="Dd7YLj" /* Maybe later */ />
            </ThemedButton>
          </CenteredActions>
        </div>
      ) : isCodeSent ? (
        <div>
          <Stack my="4">
            <div>
              <Trans
                id="oVltH4" /* We've sent a code to your email. Please check your inbox (or spam folder) and enter the co... */
              />
            </div>
            <Stack
              weight="semibold"
              textSize="lg"
              padding="2"
              textAlign="center"
              className="bg-gray-100"
              my="2"
              rounded="md"
              extraClassName="dark:bg-gray-700"
            >
              {defaultEmail2}
            </Stack>
            <Stack my="1" weight="semibold">
              <Trans id="B9mcRt" /* Enter the code here: */ />
            </Stack>
            <Field
              data-element-id="login-code-input"
              ref={inputRef2}
              type="text"
              disabled={isDisabled}
              placeholder="XXXXXXXX"
              variant="raisedLight"
              rounded="md"
              layout="none"
              padding="y2"
              fullWidth
              className="px-3 text-xl text-center"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleClick3();
                }
              }}
            />
          </Stack>
          {useAltLogin ? null : (
            <Stack textSize="xs">
              <Trans
                id="4-9ATe"
                /* Don't see the email? Check your spam folder. If you have problem receiving emails from our... */ components={{
                  0: (
                    <LinkButton
                      data-element-id="login-alternative-method-button"
                      weight="medium"
                      onClick={() => {
                        setUseAltLogin(true);
                        setIsCodeSent(false);
                      }}
                    />
                  ),
                }}
              />
            </Stack>
          )}
          {_ && (
            <Stack
              textAlign="center"
              className="text-red-500"
              textSize="sm"
              weight="semibold"
              my="2"
            >
              {_}
            </Stack>
          )}
          <CenteredRow my="4" gap="2">
            <Button
              data-element-id="login-verify-code-button"
              onClick={handleClick3}
              disabled={isDisabled || !code}
              variant="primary"
              rounded="md"
              weight="medium"
              layout="rowCenter"
              gap="2"
              focusRing
              transition="colors"
              scale="sm"
              padding="cozy"
              disabledCursor
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="hQRttt" /* Submit */ />
            </Button>
            <Button
              data-element-id="login-cancel-code-button"
              onClick={() => setIsCodeSent(false)}
              disabled={isDisabled}
              rounded="md"
              weight="medium"
              layout="rowCenter"
              gap="2"
              focusRing
              transition="colors"
              scale="sm"
              padding="cozy"
              border
              disabledCursor
              className="border-transparent text-black disabled:bg-gray-400 disabled:text-white dark:text-white"
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </Button>
          </CenteredRow>
        </div>
      ) : (
        <div>
          <div
            className={joinClassNames(
              "my-4",
              "transition-opacity",
              isDisabled && text === "passkey"
                ? "opacity-0 pointer-events-none"
                : "",
            )}
          >
            {useAltLogin ? (
              <Stack
                className="text-orange-500"
                textSize="sm"
                weight="semibold"
                my="2"
              >
                <Trans
                  id="UQfGo_" /* Using alternative email server. Please enter your email and click send login code again. */
                />
              </Stack>
            ) : null}
            <Stack my="1" weight="semibold">
              {customLabel || (
                <span>
                  <Trans id="vUqMKV" /* Enter your email: */ />
                </span>
              )}
            </Stack>
            <Field
              data-element-id="login-email-input"
              ref={inputRef}
              type="email"
              disabled={isDisabled || !allowChangeEmail}
              placeholder="example@gmail.com"
              variant="raisedLight"
              scale="field"
              rounded="md"
              layout="none"
              className="disabled:text-gray-500 dark:border-zinc-500"
              value={defaultEmail2}
              onChange={(event) => {
                setDefaultEmail2(event.target.value);
                cancelQueuedSend();
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" && defaultEmail2) {
                  event.preventDefault();
                  handleClick2();
                }
              }}
            />
            {allowChangeEmail ? (
              <Stack textSize="xs" className="text-gray-500" mt="1">
                <Trans
                  id="sJ6OIn" /* If you already have an account, this will log you in. */
                />
              </Stack>
            ) : null}
            <Stack mt="2">
              <CloudLoginCaptchaView
                onVerify={handleVerify}
                onOff={handleOff}
                onError={handleError}
                refreshKey={refreshKey}
              />
            </Stack>
            {_ && (
              <Stack
                textAlign="center"
                className="text-red-500"
                textSize="sm"
                weight="semibold"
                my="2"
              >
                {_}
              </Stack>
            )}
            {isDisabled && text === "passkey" ? null : (
              <CenteredRow my="4" gap="2">
                <Button
                  data-element-id="login-send-email-button"
                  onClick={handleClick2}
                  disabled={
                    isDisabled ||
                    isQueued ||
                    isWaitingForCaptcha ||
                    !defaultEmail2
                  }
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="rowCenter"
                  gap="2"
                  fullWidth
                  focusRing
                  transition="colors"
                  scale="sm"
                  padding="cozy"
                  disabledCursor
                >
                  {isDisabled || isQueued ? (
                    <LoadingSpinner />
                  ) : (
                    <AccountLocaleAndAuthIcons />
                  )}
                  {isQueued ? (
                    <Trans id="QOq-NN" /* Verifying… */ />
                  ) : (
                    <Trans id="7xHXyX" /* Send Code */ />
                  )}
                </Button>
              </CenteredRow>
            )}
          </div>
          {showPasskeyOption ? (
            <div
              className={joinClassNames(
                "transition-opacity",
                isDisabled && text === "email"
                  ? "opacity-0 pointer-events-none"
                  : "",
              )}
            >
              <SpacedRule />
              <CenteredRow my="4" gap="2">
                <Button
                  data-element-id="login-passkey-button"
                  onClick={() => {
                    cancelQueuedSend();
                    handleChangeLocale();
                  }}
                  disabled={isDisabled}
                  variant="primary"
                  rounded="md"
                  weight="medium"
                  layout="rowCenter"
                  gap="2"
                  fullWidth
                  focusRing
                  transition="colors"
                  scale="sm"
                  padding="cozy"
                  disabledCursor
                >
                  {isDisabled ? <LoadingSpinner /> : <KeyVerticalIcon />}
                  <Trans id="91gK4_" /* Login with Passkey */ />
                </Button>
              </CenteredRow>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
export { LOGIN_EVENT_REQUEST, LOGIN_EVENT_TOKEN_CHANGED };
export { CloudLoginCaptchaView };
export { useQueuedSend as handleIsReadyIsBusy };
export { CloudLoginForm };
