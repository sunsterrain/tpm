import type { I18n } from "@lingui/core";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { organizationLoginFailedMessage } from "./organizationLoginFailedMessage.ts";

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
  setCfToken: (value: any) => void;
  setHasCaptchaError: (value: any) => void;
  setRefreshKey: (value: any) => void;
  setIsVerifyingCode: (value: any) => void;
  setLoginFailure: (value: any) => void;
  passkeySignIn: any;
  setUnverifiedOrg: (value: any) => void;
  hostConfig: any;
  useAltLogin: any;
  cfToken: any;
  i18n: I18n;
  setIsCodeSent: (value: any) => void;
  loginCodeInputRef: { current: any };
  setIsSubmitting: (value: any) => void;
  loginCode: any;
  handleRefreshMethods: (...args: any[]) => any;
  setMfaLogin: (value: any) => void;
  onSignedIn: (...args: any[]) => any;
}) {
  const requestLoginCode = async () => {
    if (isCaptchaSolved && email) {
      if (isCaptchaRequired) {
        setCfToken("");
        setHasCaptchaError(false);
        setRefreshKey((previousRefreshKey: any) => previousRefreshKey + 1);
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
