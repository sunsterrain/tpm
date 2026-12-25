import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { useCallback, useEffect, useState } from "react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
export function PublicChatGate({ verifyURL, allowMemberLogin, children }) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isMemberLogin, setIsMemberLogin] = useState(false);
  const [text, setText] = useState("");
  const [count, setCount] = useState(0);
  const updateText = useCallback(async (pass) => {
    try {
      const response = await fetch("/api/hosted-users/public-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          pass
            ? {
                pass,
              }
            : {},
        ),
      });
      if (response.ok) {
        setIsUnlocked(true);
        return;
      }
      setText(
        response.status === 403
          ? i18n._({
              id: "3i1D2L" /* We couldn't verify your browser. Please try again. */,
            })
          : i18n._({
              id: "Na5tbm" /* We couldn't open the chat. Please try again. */,
            }),
      );
    } catch {
      setText(
        i18n._({
          id: "Na5tbm" /* We couldn't open the chat. Please try again. */,
        }),
      );
    }
  }, []);
  useEffect(() => {
    if (!verifyURL) {
      updateText(null);
      return;
    }
    const origin = new URL(verifyURL).origin;
    const handleMessage = (uRL) => {
      if (uRL.origin === origin) {
        if (uRL.data?.type === "typingmind-public-chat-pass") {
          clearTimeout(setTimeoutResult);
          updateText(uRL.data.pass);
        } else if (uRL.data?.type === "typingmind-public-chat-pass-error") {
          setText(
            i18n._({
              id: "3i1D2L" /* We couldn't verify your browser. Please try again. */,
            }),
          );
        }
      }
    };
    window.addEventListener("message", handleMessage);
    const setTimeoutResult = setTimeout(
      () =>
        setText(
          i18n._({
            id: "X9iU0j" /* Verification couldn't load. Check your connection and try again. */,
          }),
        ),
      6e4,
    );
    return () => {
      window.removeEventListener("message", handleMessage);
      clearTimeout(setTimeoutResult);
    };
  }, [verifyURL, updateText, count]);
  return isUnlocked || isMemberLogin ? (
    children
  ) : (
    <Column
      as="main"
      data-element-id="public-chat-session-gate"
      align="center"
      justify="center"
      gap="4"
      textAlign="center"
      px="6"
      className="min-h-dvh bg-white"
    >
      {text ? (
        <>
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
            <Trans id="KDw4GX" /* Try again */ />
          </ThemedButton>
        </>
      ) : (
        <Row role="status" gap="2" textSize="sm" className="text-slate-600">
          <LoadingSpinner className="h-4 w-4" />
          <Trans id="N4vnGT" /* Opening chat… */ />
        </Row>
      )}
      {allowMemberLogin ? (
        <button
          type="button"
          data-element-id="public-chat-session-member-login-button"
          onClick={() => setIsMemberLogin(true)}
          className="text-sm text-slate-600 underline hover:text-slate-900"
        >
          <Trans id="oiVyaD" /* Member login */ />
        </button>
      ) : null}
      {verifyURL && !text ? (
        <iframe
          data-element-id="public-chat-verify-frame"
          title={i18n._({
            id: "yHrk88" /* Verification */,
          })}
          src={verifyURL}
          className="h-20 w-[320px] border-0"
          key={count}
        />
      ) : null}
    </Column>
  );
}
