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
    const value = ((text2) => {
      const match =
        typeof text2 == "string"
          ? text2.trimStart().match(DATA_URL_PATTERN)
          : null;
      if (!match) return null;
      const [, text3, value3] = match;
      const [value4, ...items] = text3.split(";").map((item) => item.trim());
      if (!(value4 === "" || TEXT_MIME_PATTERN.test(value4))) return null;
      const matches = items.at(-1)?.toLowerCase() === "base64";
      try {
        var text4;
        let atobResult;
        const value6 = ((text5) => {
          const textEncoder = new TextEncoder();
          const items2 = [];
          for (const item of text5.split(PERCENT_ENCODED_SPLIT_PATTERN)) {
            if (PERCENT_ENCODED_BYTE_PATTERN.test(item))
              items2.push(parseInt(item.slice(1), 16));
            else {
              for (const item2 of textEncoder.encode(item)) items2.push(item2);
            }
          }
          return Uint8Array.from(items2);
        })(value3);
        const value7 = matches
          ? ((text4 = new TextDecoder().decode(value6)),
            (atobResult = atob(text4.replaceAll(" ", "+"))),
            Uint8Array.from(atobResult, (match) => match.charCodeAt(0)))
          : value6;
        const value5 = items.find((item) => /^charset=/i.test(item));
        return new TextDecoder(
          value5?.slice(8).replace(/^"(.*)"$/, "$1") || "utf-8",
        ).decode(value7);
      } catch {
        return null;
      }
    })(initialContextURL);
    if (value === null) {
      console.error(
        "Unsupported initialContextURL, only text data URLs are supported",
      );
      setIsOpen(true);
    } else {
      onInitialSystemMessageLoaded(value);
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
