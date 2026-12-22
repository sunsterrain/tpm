import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import "react/jsx-runtime";
import { toast } from "react-hot-toast";
import * as SimplewebauthnBrowserImport from "@simplewebauthn/browser";
import { startAuthentication } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import { changeLocale } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import {
  resolveApiOrigin,
  registerPasskey,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { AccountLocaleAndAuthIcons } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { KeyVerticalIcon } from "../i18n/AccountLocaleAndAuthIcons.jsx";
import { CloudTokenHook } from "./CloudTokenHook.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import "react-dom";
import { getAttributionParams } from "../Localization.jsx";
SimplewebauthnBrowserImport;
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { CloudLoginCaptchaView } from "./CloudLoginFormParts/CloudLoginCaptchaView.jsx";
let LOGIN_EVENT_REQUEST = "request";
let LOGIN_EVENT_TOKEN_CHANGED = "tokenChanged";
import "./CloudLoginFormParts/handleIsQueuedIsReady.jsx";
import { handleIsReadyIsBusy } from "./CloudLoginFormParts/handleIsReadyIsBusy.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { SpacedRule } from "../components/common/SpacedRule.jsx";
let messageFWsBTs = {
  id: "fWsBTs",
};
function CloudLoginForm({
  onLoggedIn,
  defaultEmail,
  allowChangeEmail = true,
  showPasskeyOption = true,
  customLabel,
}) {
  let { i18n } = useLingui(),
    { notifyTokenChanged } = CloudTokenHook(),
    [_, callback] = React.useState(null),
    [value, setValue] = React.useState(defaultEmail),
    [flag, setFlag] = React.useState(false),
    [value2, setValue2] = React.useState(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [text, setText] = React.useState("email"),
    [flag3, setFlag3] = React.useState(false),
    ref = React.useRef(false),
    [text2, setText2] = React.useState(""),
    [flag4, setFlag4] = React.useState(false),
    [refreshKey, setRefreshKey] = React.useState(0),
    [flag5, setFlag5] = React.useState(false),
    handleOff = React.useCallback(() => setFlag4(true), []),
    handleVerify = React.useCallback((text22) => {
      setText2(text22);
      text22 && setFlag5(false);
    }, []),
    value3 = flag4 || !!text2,
    callback2 = () => {
      setFlag5(false);
      setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
    },
    inputRef = React.useRef(null),
    inputRef2 = React.useRef(null),
    handleClick = () => {
      if (ref.current) {
        ref.current = false;
        notifyTokenChanged?.();
        onLoggedIn?.();
      }
    },
    callback3 = React.useEffectEvent(() => {
      handleClick();
    });
  React.useEffect(
    () => () => {
      callback3();
    },
    [],
  );
  React.useEffect(() => {
    setValue(defaultEmail);
  }, [defaultEmail]);
  MountEffectHook(() => {
    setValue(defaultEmail);
    setFlag(false);
    setValue2("");
    callback(null);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
  });
  let el = async () => {
      if (value3 && value) {
        try {
          setText("email");
          setIsDisabled(true);
          callback("");
          let response = await fetch(resolveApiOrigin() + "/api/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: value,
              useAltLogin: flag2,
              cfToken: text2,
            }),
          });
          if (response.status >= 400) {
            let data = await response.json();
            callback(
              handleI18nMessage({
                i18n,
                message: data.userMessage,
              }) || i18n._(messageFWsBTs),
            );
            callback2();
            setIsDisabled(false);
            return;
          }
          if (!response.ok) {
            callback(i18n._(messageFWsBTs));
            callback2();
            setIsDisabled(false);
            return;
          }
          setFlag(true);
          setText2("");
          setTimeout(() => {
            inputRef2.current.focus();
          }, 100);
        } catch (error) {
          console.error(error);
          callback(i18n._(messageFWsBTs));
        }
        callback2();
        setIsDisabled(false);
      }
    },
    ref2 = React.useRef(""),
    { isQueued, requestSend, cancelQueuedSend } = handleIsReadyIsBusy({
      isReady: value3,
      isBusy: isDisabled || flag5,
      send: () => {
        value === ref2.current && el();
      },
    }),
    handleClick2 = () => {
      ref2.current = value;
      requestSend();
    },
    handleError = React.useCallback(() => {
      setFlag5(true);
      cancelQueuedSend();
    }, [cancelQueuedSend]),
    handleClick3 = async () => {
      try {
        setIsDisabled(true);
        callback("");
        let attributionParams = getAttributionParams(),
          matches = Object.keys(attributionParams).length > 0,
          response = await fetch(resolveApiOrigin() + "/api/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: value,
              code: value2,
              ...(matches
                ? {
                    attribution: attributionParams,
                  }
                : {}),
            }),
          });
        if (response.status >= 400) {
          let data = await response.json();
          callback(
            handleI18nMessage({
              i18n,
              message: data.userMessage,
            }) || i18n._(messageFWsBTs),
          );
          setIsDisabled(false);
          return;
        }
        if (!response.ok) {
          callback(i18n._(messageFWsBTs));
          setIsDisabled(false);
          return;
        }
        let data2 = await response.json();
        JsCookieJsCookie.set("typingmindcloud_token", data2.token, {
          expires: 180,
          sameSite: "lax",
          secure: true,
        });
        await changeLocale(data2.locale);
        ref.current = true;
        if (data2.suggestPasskey) {
          setFlag3(true);
          setIsDisabled(false);
          return;
        }
        handleClick();
      } catch (error) {
        console.error(error);
        callback(i18n._(messageFWsBTs));
      }
      setIsDisabled(false);
    },
    callback4 = async () => {
      try {
        let startAuthenticationResult;
        setText("passkey");
        setIsDisabled(true);
        let response = await fetch(
          resolveApiOrigin() + "/api/cloud/account/passkeys/login",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization:
                "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
            },
          },
        );
        if (!response.ok) {
          toast.error(
            CoreI18n._({
              id: "ayDRyv",
            }),
          );
          setIsDisabled(false);
          return;
        }
        let data = await response.json();
        try {
          startAuthenticationResult = await startAuthentication({
            optionsJSON: data,
          });
        } catch (error) {
          console.error("passkey login failed", error.name);
          setIsDisabled(false);
          if ("InvalidStateError" === error.name)
            toast.error(
              CoreI18n._({
                id: "EhM3Oo",
              }),
            );
          else if (!("NotAllowedError" === error.name)) {
            toast.error(
              CoreI18n._({
                id: "ajVxC-",
              }),
            );
            captureException(error);
          }
          return;
        }
        let response2 = await fetch(
            resolveApiOrigin() + "/api/cloud/account/passkeys/verify-login",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization:
                  "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
              },
              body: JSON.stringify({
                credential: startAuthenticationResult,
                challenge: data.challenge,
              }),
            },
          ),
          data2 = await response2.json();
        if (!response2.ok) {
          toast.error(
            handleI18nMessage({
              i18n,
              message: data2.userMessage,
            }) ||
              CoreI18n._({
                id: "ajVxC-",
              }),
          );
          setIsDisabled(false);
          return;
        }
        JsCookieJsCookie.set("typingmindcloud_token", data2.token, {
          expires: 180,
          sameSite: "lax",
          secure: true,
        });
        await changeLocale(data2.locale);
        onLoggedIn?.();
      } catch (error) {
        toast.error(
          CoreI18n._({
            id: "ajVxC-",
          }),
        );
        setIsDisabled(false);
        captureException(error);
      }
    },
    handleClick4 = async () => {
      try {
        setIsDisabled(true);
        await registerPasskey();
        setIsDisabled(false);
        toast.success(
          CoreI18n._({
            id: "6S1Z-G",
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
              id: "a5ufwY",
            }),
        );
        setIsDisabled(false);
      }
    };
  return (
    <div>
      {flag3 ? (
        <div>
          <Stack textSize="xl" weight="semibold" textAlign="center" my="4">
            <Trans id="zCP5Au" />
          </Stack>
          <Stack my="4">
            <KeyVerticalIcon className="w-16 h-16 mx-auto text-green-600" />
          </Stack>
          <div className="my-4 text-center text-gray-600 dark:text-gray-300">
            <Trans id="xSdr2m" />
          </div>
          <Stack
            textAlign="center"
            layout="row"
            align="center"
            justify="center"
            gap="2"
          >
            <ThemedButton
              data-element-id="login-add-passkey-button"
              onClick={handleClick4}
              disabled={isDisabled}
            >
              <KeyVerticalIcon />
              <span>
                <Trans id="Dhgw41" />
              </span>
            </ThemedButton>
            <ThemedButton
              data-element-id="login-skip-passkey-button"
              onClick={handleClick}
              theme="transparent"
              disabled={isDisabled}
            >
              <Trans id="Dd7YLj" />
            </ThemedButton>
          </Stack>
        </div>
      ) : flag ? (
        <div>
          <Stack my="4">
            <div>
              <Trans id="oVltH4" />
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
              {value}
            </Stack>
            <Stack my="1" weight="semibold">
              <Trans id="B9mcRt" />
            </Stack>
            <input
              data-element-id="login-code-input"
              ref={inputRef2}
              type="text"
              disabled={isDisabled}
              placeholder="XXXXXXXX"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700 text-xl text-center"
              value={value2}
              onChange={(event) => setValue2(event.target.value)}
              onKeyDown={(event) => {
                if ("Enter" === event.key) {
                  event.preventDefault();
                  handleClick3();
                }
              }}
            />
          </Stack>
          {flag2 ? null : (
            <Stack textSize="xs">
              <Trans
                id="4-9ATe"
                components={{
                  0: (
                    <button
                      data-element-id="login-alternative-method-button"
                      className="text-blue-500 font-medium hover:underline"
                      onClick={() => {
                        setFlag2(true);
                        setFlag(false);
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
          <Stack my="4" layout="row" align="center" justify="center" gap="2">
            <button
              data-element-id="login-verify-code-button"
              onClick={handleClick3}
              disabled={isDisabled || !value2}
              className="flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"
            >
              {isDisabled ? <LoadingSpinner /> : null}
              <Trans id="hQRttt" />
            </button>
            <button
              data-element-id="login-cancel-code-button"
              onClick={() => setFlag(false)}
              disabled={isDisabled}
              className="flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-black focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2 disabled:text-white dark:text-white"
            >
              <Trans id="dEgA5A" />
            </button>
          </Stack>
        </div>
      ) : (
        <div>
          <div
            className={joinClassNames(
              "my-4",
              "transition-opacity",
              isDisabled && "passkey" === text
                ? "opacity-0 pointer-events-none"
                : "",
            )}
          >
            {flag2 ? (
              <Stack
                className="text-orange-500"
                textSize="sm"
                weight="semibold"
                my="2"
              >
                <Trans id="UQfGo_" />
              </Stack>
            ) : null}
            <Stack my="1" weight="semibold">
              {customLabel || (
                <span>
                  <Trans id="vUqMKV" />
                </span>
              )}
            </Stack>
            <input
              data-element-id="login-email-input"
              ref={inputRef}
              type="email"
              disabled={isDisabled || !allowChangeEmail}
              placeholder="example@gmail.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm dark:bg-zinc-700 disabled:text-gray-500 dark:border-zinc-500"
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                cancelQueuedSend();
              }}
              onKeyDown={(event) => {
                if ("Enter" === event.key && value) {
                  event.preventDefault();
                  handleClick2();
                }
              }}
            />
            {allowChangeEmail ? (
              <Stack textSize="xs" className="text-gray-500" mt="1">
                <Trans id="sJ6OIn" />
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
            {isDisabled && "passkey" === text ? null : (
              <Stack
                my="4"
                layout="row"
                align="center"
                justify="center"
                gap="2"
              >
                <button
                  data-element-id="login-send-email-button"
                  onClick={handleClick2}
                  disabled={isDisabled || isQueued || flag5 || !value}
                  className="flex w-full items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"
                >
                  {isDisabled || isQueued ? (
                    <LoadingSpinner />
                  ) : (
                    <AccountLocaleAndAuthIcons />
                  )}
                  {isQueued ? <Trans id="QOq-NN" /> : <Trans id="7xHXyX" />}
                </button>
              </Stack>
            )}
          </div>
          {showPasskeyOption ? (
            <div
              className={joinClassNames(
                "transition-opacity",
                isDisabled && "email" === text
                  ? "opacity-0 pointer-events-none"
                  : "",
              )}
            >
              <SpacedRule />
              <Stack
                my="4"
                layout="row"
                align="center"
                justify="center"
                gap="2"
              >
                <button
                  data-element-id="login-passkey-button"
                  onClick={() => {
                    cancelQueuedSend();
                    callback4();
                  }}
                  disabled={isDisabled}
                  className="flex w-full items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors gap-2"
                >
                  {isDisabled ? <LoadingSpinner /> : <KeyVerticalIcon />}
                  <Trans id="91gK4_" />
                </button>
              </Stack>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
export { ChatUtilitiesApi, LOGIN_EVENT_REQUEST, LOGIN_EVENT_TOKEN_CHANGED };
export { CloudLoginCaptchaView };
export { handleIsReadyIsBusy };
export { CloudLoginForm };
