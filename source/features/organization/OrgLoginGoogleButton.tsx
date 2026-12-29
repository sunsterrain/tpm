import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { GOOGLE_LOGIN_ERROR_PARAM } from "../authentication/authenticationConstants.ts";
import { loginFailedMessage } from "../authentication/loginFailedMessage.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";

import { SmallWarningIcon } from "./ui/SmallWarningIcon.tsx";

function getGoogleSignInErrorMessage(errorCode: string) {
  switch (errorCode) {
    case "not_admin":
      return {
        id: "There is no admin account for this Google email in this workspace. Log in with your email instead.",
      };
    case "unverified_email":
      return {
        id: "Google could not confirm that you own this email address. Log in with your email instead.",
      };
    case "suspended":
      return {
        id: "Your account has been suspended. Please contact your admin for more information.",
      };
    default:
      return {
        id: "Google sign-in did not complete. Please try again.",
      };
  }
}

export function OrgLoginGoogleButton() {
  const { i18n, _: translate } = useLingui();
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    const parsedURL = new URL(window.location.href);
    const searchParam = parsedURL.searchParams.get(GOOGLE_LOGIN_ERROR_PARAM);
    if (searchParam) {
      setErrorMessage(i18n._(getGoogleSignInErrorMessage(searchParam)));
      parsedURL.searchParams.delete(GOOGLE_LOGIN_ERROR_PARAM);
      window.history.replaceState(
        window.history.state,
        "",
        parsedURL.pathname + parsedURL.search + parsedURL.hash,
      );
    }
  }, [i18n]);
  useEffect(() => {
    const handlePageshow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setIsRedirecting(false);
      }
    };
    window.addEventListener("pageshow", handlePageshow);
    return () => window.removeEventListener("pageshow", handlePageshow);
  }, []);
  const startGoogleLogin = async () => {
    try {
      setIsRedirecting(true);
      setErrorMessage("");
      const response = await fetch("/api/hosted-users/start-google-login", {
        method: "POST",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(responseData.userMessage || loginFailedMessage);
        setIsRedirecting(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(loginFailedMessage);
        setIsRedirecting(false);
        return;
      }
      const { authorizationURL } = await response.json();
      window.location.assign(authorizationURL);
    } catch (error) {
      console.error(error);
      setErrorMessage(loginFailedMessage);
      setIsRedirecting(false);
    }
  };
  return (
    <div>
      <ThemedButton
        loading={isRedirecting}
        icon={<img className="h-5 w-5" src="/assets/oauth-logos/google.svg" alt={""} />}
        data-element-id="org-login-google-button"
        className="w-full !text-sm !h-11"
        theme="outline"
        onClick={startGoogleLogin}
        disabled={isRedirecting}
      >
        <Trans id="Continue with Google" />
      </ThemedButton>
      {errorMessage ? (
        <div
          role="alert"
          className="flex items-center gap-2 mt-3 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
        >
          <SmallWarningIcon />
          {errorMessage}
        </div>
      ) : null}
    </div>
  );
}
