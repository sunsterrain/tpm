import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { GOOGLE_LOGIN_ERROR_PARAM, loginFailedMessage } from "../ChatPage.jsx";
import { ERROR_NOTICE_CLASS } from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
export function OrgLoginGoogleButtonView() {
  let { i18n, _: _ } = useLingui(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [text, setText] = React.useState("");
  React.useEffect(() => {
    let uRL = new URL(window.location.href),
      value = uRL.searchParams.get(GOOGLE_LOGIN_ERROR_PARAM);
    if (value) {
      setText(
        i18n._(
          ((value2) => {
            switch (value2) {
              case "not_admin":
                return {
                  id: "v61gW6",
                };
              case "unverified_email":
                return {
                  id: "7Iu3Uu",
                };
              case "suspended":
                return {
                  id: "wxY6vL",
                };
              default:
                return {
                  id: "BO3L_l",
                };
            }
          })(value),
        ),
      );
      uRL.searchParams.delete(GOOGLE_LOGIN_ERROR_PARAM);
      window.history.replaceState(
        window.history.state,
        "",
        uRL.pathname + uRL.search + uRL.hash,
      );
    }
  }, [i18n]);
  React.useEffect(() => {
    let handlePageshow = (value) => {
      value.persisted && setIsDisabled(false);
    };
    window.addEventListener("pageshow", handlePageshow);
    return () => window.removeEventListener("pageshow", handlePageshow);
  }, []);
  let handleClick = async () => {
    try {
      setIsDisabled(true);
      setText("");
      let response = await fetch("/api/hosted-users/start-google-login", {
        method: "POST",
      });
      if (response.status >= 400) {
        let data = await response.json();
        setText(data.userMessage || loginFailedMessage);
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setText(loginFailedMessage);
        setIsDisabled(false);
        return;
      }
      let { authorizationURL } = await response.json();
      window.location.assign(authorizationURL);
    } catch (error) {
      console.error(error);
      setText(loginFailedMessage);
      setIsDisabled(false);
    }
  };
  return (
    <div>
      <ThemedButton
        data-element-id="org-login-google-button"
        className="!h-11 w-full !text-sm"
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
          <Trans id="oZyG4C" />
        </span>
      </ThemedButton>
      {text ? (
        <Stack
          role="alert"
          layout="row"
          align="center"
          gap="2"
          mt="3"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <WarningTriangleIcon className="h-4 w-4 shrink-0" />
          {text}
        </Stack>
      ) : null}
    </div>
  );
}
