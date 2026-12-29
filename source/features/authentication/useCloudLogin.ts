import type { I18n } from "@lingui/core";
import { getResponseError } from "../../services/api/responseError.ts";
import { useCloudToken } from "../account/useCloudToken.ts";
import { useState, useRef, useCallback, useEffectEvent, useEffect } from "react";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { useQueuedSend } from "../account/useQueuedSend.ts";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { registerPasskey } from "../account/registerPasskey.ts";
import { createCloudCodeVerifier } from "./createCloudCodeVerifier.ts";
import { createCloudPasskeySignIn } from "./createCloudPasskeySignIn.ts";

/** Signing in to the cloud account: by email code or passkey, with the captcha check. */
export function useCloudLogin({
  defaultEmail,
  onLoggedIn,
  i18n,
}: {
  defaultEmail: any;
  onLoggedIn: () => any;
  i18n: I18n;
}) {
  const { notifyTokenChanged } = useCloudToken();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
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
  const handleVerify = useCallback((token: string) => {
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
  const inputRef = useRef<HTMLInputElement | null>(null);
  const codeInputRef = useRef<HTMLInputElement>(null!);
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
        const responseError = await getResponseError({ i18n, response });
        if (responseError) {
          setErrorMessage(responseError);
          resetCaptcha();
          setIsSubmitting(false);
          return;
        }
        setIsCodeSent(true);
        setCfToken("");
        setTimeout(() => {
          codeInputRef.current.focus();
        }, 100);
      } catch (error: any) {
        console.error(error);
        setErrorMessage(i18n._(somethingWentWrongMessage as any));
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
  const verifyLogin = createCloudCodeVerifier({
    setIsSubmitting,
    setErrorMessage,
    email,
    code,
    i18n,
    isSubmitPendingRef,
    setIsPasskeySuggested,
    finishPendingSubmit,
  });
  const signInWithPasskey = createCloudPasskeySignIn({
    setLoginMethod,
    setIsSubmitting,
    i18n,
    onLoggedIn,
  });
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
    } catch (error: any) {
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
    signInWithPasskey,
    createPasskey,
  };
}
