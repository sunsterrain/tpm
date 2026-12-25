import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import {
  DATA_URL_PATTERN,
  TEXT_MIME_PATTERN,
  PERCENT_ENCODED_SPLIT_PATTERN,
  PERCENT_ENCODED_BYTE_PATTERN,
} from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { CenteredTitle } from "../components/blocks/CenteredTitle.jsx";
export function InitialContextErrorDialog({
  findCharacterByID,
  userCharactersLoaded,
  onInitialSystemMessageLoaded,
  onNewChatRequested,
}) {
  const text = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const { query } = text;
  useEffect(() => {
    const { initialContextURL, agent, chatTitle } = query;
    if (!initialContextURL) {
      ref.current = null;
      return;
    }
    if (ref.current === initialContextURL || !userCharactersLoaded) return;
    ref.current = initialContextURL;
    const initialMessage = ((dataURL) => {
      const match =
        typeof dataURL == "string"
          ? dataURL.trimStart().match(DATA_URL_PATTERN)
          : null;
      if (!match) return null;
      const [, header, payload] = match;
      const [mimeType, ...items] = header.split(";").map((item) => item.trim());
      if (!(mimeType === "" || TEXT_MIME_PATTERN.test(mimeType))) return null;
      const matches = items.at(-1)?.toLowerCase() === "base64";
      try {
        var base64Text;
        let atobResult;
        const payloadBytes = ((encodedText) => {
          const textEncoder = new TextEncoder();
          const bytes = [];
          for (const item of encodedText.split(PERCENT_ENCODED_SPLIT_PATTERN)) {
            if (PERCENT_ENCODED_BYTE_PATTERN.test(item))
              bytes.push(parseInt(item.slice(1), 16));
            else {
              for (const byte of textEncoder.encode(item)) bytes.push(byte);
            }
          }
          return Uint8Array.from(bytes);
        })(payload);
        const decodedBytes = matches
          ? ((base64Text = new TextDecoder().decode(payloadBytes)),
            (atobResult = atob(base64Text.replaceAll(" ", "+"))),
            Uint8Array.from(atobResult, (match) => match.charCodeAt(0)))
          : payloadBytes;
        const charsetParameter = items.find((item) => /^charset=/i.test(item));
        return new TextDecoder(
          charsetParameter?.slice(8).replace(/^"(.*)"$/, "$1") || "utf-8",
        ).decode(decodedBytes);
      } catch {
        return null;
      }
    })(initialContextURL);
    if (initialMessage === null) {
      console.error(
        "Unsupported initialContextURL, only text data URLs are supported",
      );
      setIsOpen(true);
    } else {
      onInitialSystemMessageLoaded(initialMessage);
      const character = agent && findCharacterByID(agent);
      onNewChatRequested({
        clonedChat: {
          chatTitle,
          messages: [],
          preview: i18n._({
            id: "hIQkLb" /* New chat */,
          }),
          createdAt: new Date(),
          updatedAt: new Date(),
          syncedAt: null,
          character,
        },
        character,
      });
    }
    text.replace(
      {
        pathname: "/",
      },
      undefined,
      {
        shallow: true,
      },
    );
  }, [
    query,
    text,
    findCharacterByID,
    onInitialSystemMessageLoaded,
    userCharactersLoaded,
  ]);
  return (
    <>
      <AppDialog
        data-element-id="initial-context-error-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        wide={true}
      >
        <CenteredTitle>
          <Trans id="O7Pt9v" /* Unable to Load Context */ />
        </CenteredTitle>
        <Stack my="2" textAlign="center" textSize="sm">
          <Trans
            id="W4JNTJ" /* We encountered an error loading the initial context. You can continue using the applicatio... */
          />
        </Stack>
        <CenteredActions mt="6" gap="2">
          <ActionButton
            data-element-id="initial-context-error-close-button"
            onClick={() => setIsOpen(false)}
            variant="primaryFlat"
            gap="space1"
            border
            className="border-transparent shadow-sm focus:ring-blue-500 disabled:bg-gray-500"
          >
            <span>
              <Trans id="76gPWk" /* Got it */ />
            </span>
          </ActionButton>
        </CenteredActions>
      </AppDialog>
    </>
  );
}
