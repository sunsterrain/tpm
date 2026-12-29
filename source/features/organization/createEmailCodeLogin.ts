import type { Dispatch, SetStateAction } from "react";
import type { I18n } from "@lingui/core";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { organizationLoginFailedMessage } from "./organizationLoginFailedMessage.ts";
import type { HostConfig } from "../../shared/types";

/** Send, resend and check the login code of a team member. */
export function createEmailCodeLogin({
  isCaptchaSolved,
  email,
  isCaptchaRequired,
  setCfToken,
  setHasCaptchaError,
  setRefreshKey,
  setIsVerifyingCode,
  setLoginFailure,
  passkeySignIn,
  setUnverifiedOrg,
  hostConfig,
  useAltLogin,
  cfToken,
  i18n,
  setIsCodeSent,
  loginCodeInputRef,
  setIsSubmitting,
  loginCode,
  handleRefreshMethods,
  setMfaLogin,
  onSignedIn,
}: {
  isCaptchaSolved: boolean;
  email: string;
  isCaptchaRequired: boolean;
  setCfToken: Dispatch<SetStateAction<string>>;
  setHasCaptchaError: Dispatch<SetStateAction<boolean>>;
  setRefreshKey: Dispatch<SetStateAction<number>>;
  setIsVerifyingCode: Dispatch<SetStateAction<boolean>>;
  setLoginFailure: Dispatch<SetStateAction<string | null>>;
  passkeySignIn: {
    available: boolean;
    signingIn: boolean;
    error: string;
    signInWithPasskey: () => Promise<void>;
    clearError: () => void;
  };
  setUnverifiedOrg: Dispatch<any>;
  hostConfig: HostConfig;
  useAltLogin: boolean;
  cfToken: string;
  i18n: I18n;
  setIsCodeSent: Dispatch<SetStateAction<boolean>>;
  loginCodeInputRef: { current: any };
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
  loginCode: string;
  handleRefreshMethods: () => Promise<boolean>;
  setMfaLogin: (value: { pending: boolean; }) => void;
  onSignedIn: () => Promise<void>;
}) {
  const requestLoginCode = async () => {
    if (isCaptchaSolved && email) {
      if (isCaptchaRequired) {
        setCfToken("");
        setHasCaptchaError(false);
        setRefreshKey((previousRefreshKey) => previousRefreshKey + 1);
      }
      try {
        setIsVerifyingCode(true);
        setLoginFailure("");
        passkeySignIn.clearError();
        setUnverifiedOrg(null);
        const storedValue = window.localStorage.getItem("SKIP_EMAIL");
        const response = await fetch("/api/hosted-users/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            orgID: hostConfig.orgID,
            skipEmail: storedValue,
            useAltLogin,
            ...(isCaptchaRequired
              ? {
                  cfToken,
                }
              : {}),
          }),
        });
        if (response.status >= 400) {
          const responseData = await response.json();
          if (responseData.error === "org_unverified") {
            setUnverifiedOrg({
              maskedAdminEmail: responseData.maskedAdminEmail,
              verificationEmailSent: false,
            });
            setIsVerifyingCode(false);
            return;
          }
          setLoginFailure(
            handleI18nMessage({
              i18n,
              message: responseData.userMessage,
            }) || i18n._(organizationLoginFailedMessage),
          );
          setIsVerifyingCode(false);
          return;
        }
        if (!response.ok) {
          setLoginFailure(i18n._(organizationLoginFailedMessage));
          setIsVerifyingCode(false);
          return;
        }
        setIsCodeSent(true);
        setTimeout(() => {
          loginCodeInputRef.current?.focus();
        }, 100);
      } catch (error) {
        console.error(error);
        setLoginFailure(organizationLoginFailedMessage);
      }
      setIsVerifyingCode(false);
    }
  };
  const resendVerificationEmail = async () => {
    try {
      setIsSubmitting(true);
      setLoginFailure("");
      const response = await fetch("/api/hosted-users/resend-org-verification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          orgID: hostConfig.orgID,
        }),
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setLoginFailure(responseData.userMessage || organizationLoginFailedMessage);
        return;
      }
      if (!response.ok) {
        setLoginFailure(organizationLoginFailedMessage);
        return;
      }
      setUnverifiedOrg((previousState: any) =>
        previousState
          ? {
              ...previousState,
              verificationEmailSent: true,
            }
          : previousState,
      );
    } catch (error) {
      console.error(error);
      setLoginFailure(organizationLoginFailedMessage);
    } finally {
      setIsSubmitting(false);
    }
  };
  const verifyLoginCode = async () => {
    try {
      setIsVerifyingCode(true);
      setLoginFailure("");
      const response = await fetch("/api/hosted-users/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          code: loginCode,
          orgID: hostConfig.orgID,
        }),
        credentials: "include",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setLoginFailure(responseData.userMessage || organizationLoginFailedMessage);
        setIsVerifyingCode(false);
        return;
      }
      if (!response.ok) {
        setLoginFailure(organizationLoginFailedMessage);
        setIsVerifyingCode(false);
        return;
      }
      if ((await response.json().catch(() => ({}))).mfaRequired) {
        if (!(await handleRefreshMethods())) {
          setMfaLogin({
            pending: true,
          });
        }
        setIsVerifyingCode(false);
        return;
      }
      await onSignedIn();
    } catch (error) {
      console.error(error);
      setLoginFailure(organizationLoginFailedMessage);
    }
  };
  return { requestLoginCode, resendVerificationEmail, verifyLoginCode };
}
