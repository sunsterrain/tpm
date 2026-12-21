import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import { useHostedUser } from "./HostedUserProvider.jsx";
import * as React from "react";
import { toast } from "react-hot-toast";
import { joinClassNames } from "../ChatUtilities.jsx";
import {
  FIELD_TITLE_CLASS,
  ERROR_NOTICE_CLASS,
  FIELD_LABEL_CLASS,
} from "../ui/AccountFormStyles.jsx";
let m = {
  id: "E4hqYD",
};
let h = ["firstName", "lastName", "aboutMe"];
let f = (e) => ({
  firstName: e?.firstName || "",
  lastName: e?.lastName || "",
  aboutMe: e?.aboutMe || "",
});
function AccountProfileSection() {
  let { i18n, _: p } = useLingui(),
    { user, loadUser } = useHostedUser(),
    [j, v] = React.useState(() => f(user?.profile)),
    [y, w] = React.useState(false),
    [k, N] = React.useState(null),
    [C, O] = React.useState(false),
    S = f(user?.profile),
    _ = h.some((e) => j[e] !== S[e]),
    L = !!j.firstName.trim() && !!j.lastName.trim(),
    [A, E] = React.useState(false),
    [R, T] = React.useState(false),
    I = async () => {
      E(false);
      (await loadUser()) || E(true);
    },
    P = async () => {
      T(true);
      await I();
      T(false);
    };
  React.useEffect(() => {
    user || I();
  }, []);
  let B = !!user,
    H = y || !B,
    M = React.useRef(S);
  React.useEffect(() => {
    let e = M.current,
      t = f(user?.profile);
    M.current = t;
    user && v((s) => (h.some((t) => s[t] !== e[t]) ? s : t));
  }, [user, user?.profile]);
  let D = (e) => {
      v((t) => ({
        ...t,
        [e.target.name]: e.target.value,
      }));
    },
    U = async (t) => {
      t.preventDefault();
      if (_ && !H) {
        if (!L) return void O(true);
        O(false);
        w(true);
        N(null);
        try {
          let t = await fetch("/api/hosted-users/users/self", {
            headers: {
              "Content-Type": "application/json",
            },
            method: "PUT",
            body: JSON.stringify({
              ...(user?.profile || {}),
              ...j,
            }),
          });
          if (t.status >= 400) {
            let s = await t.json().catch(() => null);
            N(s?.userMessage || i18n._(m));
            return;
          }
          await loadUser();
          toast.success(
            p({
              id: "HwT181",
            }),
          );
        } catch (error) {
          console.error("Error on saving account information", error);
          N(i18n._(m));
        } finally {
          w(false);
        }
      }
    };
  return (
    <section
      data-element-id="account-profile-section"
      aria-labelledby="account-profile-title"
    >
      <h3 id="account-profile-title" className={FIELD_TITLE_CLASS}>
        <Trans id="vERlcd" />
      </h3>
      {!user && A ? (
        <div
          role="alert"
          className={joinClassNames(
            ERROR_NOTICE_CLASS,
            "mt-3 flex items-start gap-2",
          )}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0 flex-1">
            <div>
              <Trans id="Soan3g" />
            </div>
            <ThemedButton
              data-element-id="account-profile-retry-button"
              className="mt-2"
              size="compact"
              theme="light-slate"
              disabled={R}
              onClick={P}
            >
              {R ? <LoadingSpinner /> : null}
              <Trans id="KDw4GX" />
            </ThemedButton>
          </div>
        </div>
      ) : null}
      <form
        data-element-id="account-profile-form"
        className="mt-3 flex flex-col gap-5"
        onSubmit={U}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="V1EGGU" />
              <span
                aria-hidden="true"
                className="text-red-600 dark:text-red-400"
              >
                {" "}
                {"*"}
              </span>
            </span>
            <StyledTextInput
              data-element-id="account-profile-first-name-input"
              name="firstName"
              autoComplete="given-name"
              aria-required="true"
              aria-invalid={C && !j.firstName.trim()}
              aria-describedby={
                C && !j.firstName.trim()
                  ? "account-profile-first-name-error"
                  : void 0
              }
              value={j.firstName}
              onChange={D}
              disabled={H}
            />
            {C && !j.firstName.trim() ? (
              <span
                id="account-profile-first-name-error"
                role="alert"
                className="text-sm text-red-600 dark:text-red-400"
              >
                <Trans id="z6E_9b" />
              </span>
            ) : null}
          </label>
          <label className="flex flex-col gap-2">
            <span className={FIELD_LABEL_CLASS}>
              <Trans id="1ZaQUH" />
              <span
                aria-hidden="true"
                className="text-red-600 dark:text-red-400"
              >
                {" "}
                {"*"}
              </span>
            </span>
            <StyledTextInput
              data-element-id="account-profile-last-name-input"
              name="lastName"
              autoComplete="family-name"
              aria-required="true"
              aria-invalid={C && !j.lastName.trim()}
              aria-describedby={
                C && !j.lastName.trim()
                  ? "account-profile-last-name-error"
                  : void 0
              }
              value={j.lastName}
              onChange={D}
              disabled={H}
            />
            {C && !j.lastName.trim() ? (
              <span
                id="account-profile-last-name-error"
                role="alert"
                className="text-sm text-red-600 dark:text-red-400"
              >
                <Trans id="CTmwwP" />
              </span>
            ) : null}
          </label>
        </div>
        <label className="flex flex-col gap-2">
          <span className={FIELD_LABEL_CLASS}>
            <Trans id="IJbwnu" />
          </span>
          <StyledTextarea
            data-element-id="account-profile-about-me-input"
            name="aboutMe"
            rows={2}
            className="py-2.5"
            placeholder={p({
              id: "OkNqiK",
            })}
            value={j.aboutMe}
            onChange={D}
            disabled={H}
          />
        </label>
        {k ? (
          <div role="alert" className={ERROR_NOTICE_CLASS}>
            {k}
          </div>
        ) : null}
        <div className="flex flex-wrap justify-end gap-2">
          {_ ? (
            <ThemedButton
              data-element-id="account-profile-discard-button"
              theme="light-slate"
              disabled={H}
              onClick={() => {
                N(null);
                O(false);
                v(S);
              }}
            >
              <Trans id="3EbjfR" />
            </ThemedButton>
          ) : null}
          <ThemedButton
            data-element-id="account-profile-save-button"
            type="submit"
            disabled={y || !_}
          >
            {y ? <LoadingSpinner /> : null}
            <Trans id="j2PX0f" />
          </ThemedButton>
        </div>
      </form>
    </section>
  );
}
export { AccountProfileSection };
