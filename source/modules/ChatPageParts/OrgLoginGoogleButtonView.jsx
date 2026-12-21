import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { GOOGLE_LOGIN_ERROR_PARAM, loginFailedMessage } from "../ChatPage.jsx";
import { ERROR_NOTICE_CLASS } from "../ui/AccountFormStyles.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function OrgLoginGoogleButtonView() {
  let { i18n, _: t } = useLingui(),
    [s, a] = React.useState(false),
    [n, i] = React.useState("");
  React.useEffect(() => {
    let uRL = new URL(window.location.href),
      s = uRL.searchParams.get(GOOGLE_LOGIN_ERROR_PARAM);
    if (s) {
      i(
        i18n._(
          ((e) => {
            switch (e) {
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
          })(s),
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
    let e = (e) => {
      e.persisted && a(false);
    };
    window.addEventListener("pageshow", e);
    return () => window.removeEventListener("pageshow", e);
  }, []);
  let r = async () => {
    try {
      a(true);
      i("");
      let e = await fetch("/api/hosted-users/start-google-login", {
        method: "POST",
      });
      if (e.status >= 400) {
        let t = await e.json();
        i(t.userMessage || loginFailedMessage);
        a(false);
        return;
      }
      if (!e.ok) {
        i(loginFailedMessage);
        a(false);
        return;
      }
      let { authorizationURL } = await e.json();
      window.location.assign(authorizationURL);
    } catch (error) {
      console.error(error);
      i(loginFailedMessage);
      a(false);
    }
  };
  return (
    <div>
      <ThemedButton
        data-element-id="org-login-google-button"
        className="!h-11 w-full !text-sm"
        theme="outline"
        onClick={r}
        disabled={s}
      >
        {s ? (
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
      {n ? (
        <div
          role="alert"
          className={joinClassNames(
            ERROR_NOTICE_CLASS,
            "mt-3 flex items-center gap-2",
          )}
        >
          <WarningTriangleIcon className="h-4 w-4 shrink-0" />
          {n}
        </div>
      ) : null}
    </div>
  );
}
