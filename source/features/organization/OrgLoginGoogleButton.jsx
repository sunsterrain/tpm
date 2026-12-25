import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { GOOGLE_LOGIN_ERROR_PARAM } from "../authentication/authenticationConstants.js";
import { loginFailedMessage } from "../authentication/loginFailedMessage.js";
import { ERROR_NOTICE_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useState } from "react";
import { Row } from "../../shared/ui/Row.jsx";
import { SmallWarningIcon } from "../../shared/ui/icons/SmallWarningIcon.jsx";

function getGoogleSignInErrorMessage(errorCode) {
  switch (errorCode) {
    case "not_admin":
      return {
        id: "v61gW6" /* There is no admin account for this Google email in this workspace. Log in with your email... */,
      };
    case "unverified_email":
      return {
        id: "7Iu3Uu" /* Google could not confirm that you own this email address. Log in with your email instead. */,
      };
    case "suspended":
      return {
        id: "wxY6vL" /* Your account has been suspended. Please contact your admin for more information. */,
      };
    default:
      return {
        id: "BO3L_l" /* Google sign-in did not complete. Please try again. */,
      };
  }
}

export function OrgLoginGoogleButton() {
  const { i18n, _ } = useLingui();
  const [isDisabled, setIsDisabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  useEffect(() => {
    const uRL = new URL(window.location.href);
    const searchParam = uRL.searchParams.get(GOOGLE_LOGIN_ERROR_PARAM);
    if (searchParam) {
      setErrorMessage(i18n._(getGoogleSignInErrorMessage(searchParam)));
      uRL.searchParams.delete(GOOGLE_LOGIN_ERROR_PARAM);
      window.history.replaceState(
        window.history.state,
        "",
        uRL.pathname + uRL.search + uRL.hash,
      );
    }
  }, [i18n]);
  useEffect(() => {
    const handlePageshow = (event) => {
      if (event.persisted) {
        setIsDisabled(false);
      }
    };
    window.addEventListener("pageshow", handlePageshow);
    return () => window.removeEventListener("pageshow", handlePageshow);
  }, []);
  const handleClick = async () => {
    try {
      setIsDisabled(true);
      setErrorMessage("");
      const response = await fetch("/api/hosted-users/start-google-login", {
        method: "POST",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(responseData.userMessage || loginFailedMessage);
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(loginFailedMessage);
        setIsDisabled(false);
        return;
      }
      const { authorizationURL } = await response.json();
      window.location.assign(authorizationURL);
    } catch (error) {
      console.error(error);
      setErrorMessage(loginFailedMessage);
      setIsDisabled(false);
    }
  };
  return (
    <div>
      <ThemedButton
        data-element-id="org-login-google-button"
        fullWidth
        text="sm"
        height="11"
        theme="outline"
        onClick={handleClick}
        disabled={isDisabled}
      >
        {isDisabled ? (
          <LoadingSpinner />
        ) : (
          <img
            className="h-5 w-5"
            src="/assets/oauth-logos/google.svg"
            alt={""}
          />
        )}
        <span>
          <Trans id="oZyG4C" /* Continue with Google */ />
        </span>
      </ThemedButton>
      {errorMessage ? (
        <Row
          role="alert"
          gap="2"
          mt="3"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <SmallWarningIcon />
          {errorMessage}
        </Row>
      ) : null}
    </div>
  );
}
