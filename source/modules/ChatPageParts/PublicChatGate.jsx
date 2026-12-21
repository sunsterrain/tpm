import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PublicChatSessionGate } from "../components/layout/PublicChatSessionGate.jsx";
import { PublicChatSessionMemberLoginButton } from "../components/buttons/PublicChatSessionMemberLoginButton.jsx";
import { PublicChatVerifyFrame } from "../components/media/PublicChatVerifyFrame.jsx";
export function PublicChatGate({ verifyURL, allowMemberLogin, children }) {
  let [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [text, setText] = React.useState(""),
    [count, setCount] = React.useState(0),
    callback = React.useCallback(async (value) => {
      try {
        let response = await fetch("/api/hosted-users/public-session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            value
              ? {
                  pass: value,
                }
              : {},
          ),
        });
        if (response.ok) return void setFlag(true);
        setText(
          403 === response.status
            ? i18n._({
                id: "3i1D2L",
              })
            : i18n._({
                id: "Na5tbm",
              }),
        );
      } catch {
        setText(
          i18n._({
            id: "Na5tbm",
          }),
        );
      }
    }, []);
  return (React.useEffect(() => {
    if (!verifyURL) return void callback(null);
    let origin = new URL(verifyURL).origin,
      handleMessage = (value) => {
        if (value.origin === origin) {
          if (value.data?.type === "typingmind-public-chat-pass") {
            clearTimeout(setTimeoutResult);
            callback(value.data.pass);
          } else
            value.data?.type === "typingmind-public-chat-pass-error" &&
              setText(
                i18n._({
                  id: "3i1D2L",
                }),
              );
        }
      };
    window.addEventListener("message", handleMessage);
    let setTimeoutResult = setTimeout(
      () =>
        setText(
          i18n._({
            id: "X9iU0j",
          }),
        ),
      6e4,
    );
    return () => {
      window.removeEventListener("message", handleMessage);
      clearTimeout(setTimeoutResult);
    };
  }, [verifyURL, callback, count]),
  flag || flag2) ? (
    children
  ) : (
    <PublicChatSessionGate>
      {text ? (
        <ReactJsxRuntime.Fragment>
          <p role="alert" className="max-w-sm text-sm text-red-600">
            {text}
          </p>
          <ThemedButton
            data-element-id="public-chat-session-retry-button"
            onClick={() => {
              setText("");
              setCount((previousCount) => previousCount + 1);
            }}
            className="!text-sm"
          >
            <Trans id="KDw4GX" />
          </ThemedButton>
        </ReactJsxRuntime.Fragment>
      ) : (
        <div
          role="status"
          className="flex items-center gap-2 text-sm text-slate-600"
        >
          <LoadingSpinner className="h-4 w-4" />
          <Trans id="N4vnGT" />
        </div>
      )}
      {allowMemberLogin ? (
        <PublicChatSessionMemberLoginButton
          type="button"
          onClick={() => setFlag2(true)}
        >
          <Trans id="oiVyaD" />
        </PublicChatSessionMemberLoginButton>
      ) : null}
      {verifyURL && !text ? (
        <PublicChatVerifyFrame
          title={i18n._({
            id: "yHrk88",
          })}
          src={verifyURL}
          key={count}
        />
      ) : null}
    </PublicChatSessionGate>
  );
}
