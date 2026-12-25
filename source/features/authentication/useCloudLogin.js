import { useCloudToken } from "../account/useCloudToken.js";
import { useState, useRef, useCallback, useEffectEvent, useEffect } from "react";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { useQueuedSend } from "../account/useQueuedSend.js";
import { getAttributionParams } from "../../i18n/Localization.js";
import Cookies from "js-cookie";
import { changeLocale } from "../../i18n/accountLocale.js";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { startAuthentication } from "@simplewebauthn/browser";
import { captureException } from "@sentry/browser";
import { registerPasskey } from "../account/registerPasskey.js";

/** Signing in to the cloud account: by email code or passkey, with the captcha check. */
export function useCloudLogin({ defaultEmail, onLoggedIn, i18n }) {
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
  return {
    errorMessage,
    email,
    setEmail,
    isCodeSent,
    setIsCodeSent,
    code,
    setCode,
    isSubmitting,
    useAltLogin,
    setUseAltLogin,
    loginMethod,
    isPasskeySuggested,
    refreshKey,
    isWaitingForCaptcha,
    handleOff,
    handleVerify,
    inputRef,
    codeInputRef,
    finishPendingSubmit,
    isQueued,
    cancelQueuedSend,
    requestLoginSend,
    handleError,
    verifyLogin,
    handleChangeLocale,
    createPasskey,
  };
}
