import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import {
  DATA_URL_PATTERN,
  TEXT_MIME_PATTERN,
  PERCENT_ENCODED_SPLIT_PATTERN,
  PERCENT_ENCODED_BYTE_PATTERN,
} from "../../shared/constants/textPatterns.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { CenteredTitle } from "../../shared/ui/blocks/CenteredTitle.tsx";
import { PrimaryDialogButton } from "../../shared/ui/buttons/PrimaryDialogButton.tsx";
import type { Agent } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

function getPayloadBytes(encodedText: string) {
  const textEncoder = new TextEncoder();
  const bytes = [];
  for (const item of encodedText.split(PERCENT_ENCODED_SPLIT_PATTERN)) {
    if (PERCENT_ENCODED_BYTE_PATTERN.test(item)) bytes.push(parseInt(item.slice(1), 16));
    else {
      for (const byte of textEncoder.encode(item)) bytes.push(byte);
    }
  }
  return Uint8Array.from(bytes);
}

function getInitialMessage(dataURL: string) {
  const match = typeof dataURL == "string" ? dataURL.trimStart().match(DATA_URL_PATTERN) : null;
  if (!match) return null;
  const [, header, payload] = match;
  const [mimeType, ...items] = header.split(";").map((item) => item.trim());
  if (!(mimeType === "" || TEXT_MIME_PATTERN.test(mimeType))) return null;
  const isBase64 = items.at(-1)?.toLowerCase() === "base64";
  try {
    const payloadBytes = getPayloadBytes(payload);
    const decodedBytes = isBase64
      ? Uint8Array.from(
          atob(new TextDecoder().decode(payloadBytes).replaceAll(" ", "+")),
          (character) => character.charCodeAt(0),
        )
      : payloadBytes;
    const charsetParameter = items.find((item) => /^charset=/i.test(item));
    return new TextDecoder(charsetParameter?.slice(8).replace(/^"(.*)"$/, "$1") || "utf-8").decode(
      decodedBytes,
    );
  } catch {
    return null;
  }
}

interface InitialContextErrorDialogProps {
  findCharacterByID: (agent: Agent) => any;
  userCharactersLoaded: boolean;
  onInitialSystemMessageLoaded: Dispatch<SetStateAction<string>>;
  onNewChatRequested: (...args: any[]) => void;
}

export function InitialContextErrorDialog({
  findCharacterByID,
  userCharactersLoaded,
  onInitialSystemMessageLoaded,
  onNewChatRequested,
}: InitialContextErrorDialogProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const loadedContextURLRef = useRef<string | null>(null);
  const { query } = router;
  useEffect(() => {
    const { initialContextURL, agent, chatTitle } = query;
    if (!initialContextURL) {
      loadedContextURLRef.current = null;
      return;
    }
    if (loadedContextURLRef.current === initialContextURL || !userCharactersLoaded) return;
    loadedContextURLRef.current = initialContextURL;
    const initialMessage = getInitialMessage(initialContextURL);
    if (initialMessage === null) {
      console.error("Unsupported initialContextURL, only text data URLs are supported");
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
    router.replace(
      {
        pathname: "/",
      },
      undefined,
      {
        shallow: true,
      },
    );
  }, [query, router, findCharacterByID, onInitialSystemMessageLoaded, userCharactersLoaded]);
  return (
    <>
      <AppDialog
        data-element-id="initial-context-error-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        size="lg"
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
          <PrimaryDialogButton
            data-element-id="initial-context-error-close-button"
            onClick={() => setIsOpen(false)}
          >
            <span>
              <Trans id="76gPWk" /* Got it */ />
            </span>
          </PrimaryDialogButton>
        </CenteredActions>
      </AppDialog>
    </>
  );
}
