import {
  type ComponentProps,
  type ElementType,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from "react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

import { Button } from "../../../shared/ui/Button.tsx";

function PublicChatSessionGateColumn({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="flex flex-col items-center justify-center gap-4 text-center px-6 bg-white min-h-dvh"
      {...props}
    />
  );
}

interface PublicChatGateProps {
  verifyURL: string;
  allowMemberLogin: boolean;
  children: ReactNode;
}

export function PublicChatGate({ verifyURL, allowMemberLogin, children }: PublicChatGateProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isMemberLogin, setIsMemberLogin] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [attempt, setAttempt] = useState(0);
  const startPublicSession = useCallback(async (pass: any) => {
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
      setErrorMessage(
        response.status === 403
          ? i18n._("We couldn't verify your browser. Please try again.")
          : i18n._("We couldn't open the chat. Please try again."),
      );
    } catch {
      setErrorMessage(i18n._("We couldn't open the chat. Please try again."));
    }
  }, []);
  useEffect(() => {
    if (!verifyURL) {
      startPublicSession(null);
      return;
    }
    const origin = new URL(verifyURL).origin;
    const handleMessage = (parsedURL: MessageEvent<any>) => {
      if (parsedURL.origin === origin) {
        if (parsedURL.data?.type === "typingmind-public-chat-pass") {
          clearTimeout(timeoutID);
          startPublicSession(parsedURL.data.pass);
        } else if (parsedURL.data?.type === "typingmind-public-chat-pass-error") {
          setErrorMessage(i18n._("We couldn't verify your browser. Please try again."));
        }
      }
    };
    window.addEventListener("message", handleMessage);
    const timeoutID = setTimeout(
      () =>
        setErrorMessage(i18n._("Verification couldn't load. Check your connection and try again.")),
      60_000,
    );
    return () => {
      window.removeEventListener("message", handleMessage);
      clearTimeout(timeoutID);
    };
  }, [verifyURL, startPublicSession, attempt]);
  return isUnlocked || isMemberLogin ? (
    children
  ) : (
    <PublicChatSessionGateColumn as="main" data-element-id="public-chat-session-gate">
      {errorMessage ? (
        <>
          <p role="alert" className="text-red-600 text-sm max-w-sm">
            {errorMessage}
          </p>
          <ThemedButton
            data-element-id="public-chat-session-retry-button"
            onClick={() => {
              setErrorMessage("");
              setAttempt((previousCount) => previousCount + 1);
            }}
            className="!text-sm"
          >
            <Trans id="Try again" />
          </ThemedButton>
        </>
      ) : (
        <div role="status" className="flex items-center gap-2 text-sm text-slate-600">
          <LoadingSpinner className="h-4 w-4" />
          <Trans id="Opening chat…" />
        </div>
      )}
      {allowMemberLogin ? (
        <Button
          className="text-sm text-slate-600 underline hover:text-slate-900"
          type="button"
          data-element-id="public-chat-session-member-login-button"
          onClick={() => setIsMemberLogin(true)}
        >
          <Trans id="Member login" />
        </Button>
      ) : null}
      {verifyURL && !errorMessage ? (
        <iframe
          data-element-id="public-chat-verify-frame"
          title={i18n._("Verification")}
          src={verifyURL}
          className="h-20 w-[320px] border-0"
          key={attempt}
        />
      ) : null}
    </PublicChatSessionGateColumn>
  );
}
