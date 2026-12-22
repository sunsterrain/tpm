import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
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
    <Stack
      as="main"
      data-element-id="public-chat-session-gate"
      layout="row"
      className="min-h-dvh flex-col"
      align="center"
      justify="center"
      gap="4"
      extraClassName="bg-white"
      px="6"
      textAlign="center"
    >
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
        <Stack
          role="status"
          layout="row"
          align="center"
          gap="2"
          textSize="sm"
          className="text-slate-600"
        >
          <LoadingSpinner className="h-4 w-4" />
          <Trans id="N4vnGT" />
        </Stack>
      )}
      {allowMemberLogin ? (
        <button
          type="button"
          data-element-id="public-chat-session-member-login-button"
          onClick={() => setFlag2(true)}
          className="text-sm text-slate-600 underline hover:text-slate-900"
        >
          <Trans id="oiVyaD" />
        </button>
      ) : null}
      {verifyURL && !text ? (
        <iframe
          data-element-id="public-chat-verify-frame"
          title={i18n._({
            id: "yHrk88",
          })}
          src={verifyURL}
          className="h-20 w-[320px] border-0"
          key={count}
        />
      ) : null}
    </Stack>
  );
}
