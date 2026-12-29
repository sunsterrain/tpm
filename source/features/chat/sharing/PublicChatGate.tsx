import { Box } from "../../../shared/ui/Box.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { useCallback, useEffect, useState } from "react";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Row } from "../../../shared/ui/Row.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import type { ButtonProps } from "../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";

function PublicChatSessionGateColumn(props: StackProps) {
  return (
    <Column
      align="center"
      justify="center"
      gap="4"
      textAlign="center"
      px="6"
      fill="white"
      className="min-h-dvh"
      {...props}
    />
  );
}

function PublicChatSessionMemberLoginButton(props: ButtonProps) {
  return (
    <Button scale="sm" tone="captionSlate" underline className="hover:text-slate-900" {...props} />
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
          ? i18n._({
              id: "3i1D2L" /* We couldn't verify your browser. Please try again. */,
            })
          : i18n._({
              id: "Na5tbm" /* We couldn't open the chat. Please try again. */,
            }),
      );
    } catch {
      setErrorMessage(
        i18n._({
          id: "Na5tbm" /* We couldn't open the chat. Please try again. */,
        }),
      );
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
          setErrorMessage(
            i18n._({
              id: "3i1D2L" /* We couldn't verify your browser. Please try again. */,
            }),
          );
        }
      }
    };
    window.addEventListener("message", handleMessage);
    const timeoutID = setTimeout(
      () =>
        setErrorMessage(
          i18n._({
            id: "X9iU0j" /* Verification couldn't load. Check your connection and try again. */,
          }),
        ),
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
          <Paragraph role="alert" tone="red" scale="sm" maxWidth="sm">
            {errorMessage}
          </Paragraph>
          <ThemedButton
            data-element-id="public-chat-session-retry-button"
            onClick={() => {
              setErrorMessage("");
              setAttempt((previousCount) => previousCount + 1);
            }}
            text="sm"
          >
            <Trans id="KDw4GX" /* Try again */ />
          </ThemedButton>
        </>
      ) : (
        <Row role="status" gap="2" textSize="sm" tone="captionSlate">
          <LoadingSpinner className="h-4 w-4" />
          <Trans id="N4vnGT" /* Opening chat… */ />
        </Row>
      )}
      {allowMemberLogin ? (
        <PublicChatSessionMemberLoginButton
          type="button"
          data-element-id="public-chat-session-member-login-button"
          onClick={() => setIsMemberLogin(true)}
        >
          <Trans id="oiVyaD" /* Member login */ />
        </PublicChatSessionMemberLoginButton>
      ) : null}
      {verifyURL && !errorMessage ? (
        <Box
          as="iframe"
          data-element-id="public-chat-verify-frame"
          title={i18n._({
            id: "yHrk88" /* Verification */,
          })}
          src={verifyURL}
          h="20"
          w="320px"
          borderWidth="0"
          key={attempt}
        />
      ) : null}
    </PublicChatSessionGateColumn>
  );
}
