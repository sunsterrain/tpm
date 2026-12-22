import * as NextRouter from "next/router";
import * as React from "react";
import {
  DATA_URL_PATTERN,
  TEXT_MIME_PATTERN,
  PERCENT_ENCODED_SPLIT_PATTERN,
  PERCENT_ENCODED_BYTE_PATTERN,
} from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function InitialContextErrorDialogView({
  findCharacterByID,
  userCharactersLoaded,
  onInitialSystemMessageLoaded,
  onNewChatRequested,
}) {
  let text = (0, NextRouter.useRouter)(),
    [isOpen, setIsOpen] = React.useState(false),
    ref = React.useRef(null),
    { query } = text;
  React.useEffect(() => {
    let { initialContextURL, agent, chatTitle } = query;
    if (!initialContextURL) {
      ref.current = null;
      return;
    }
    if (ref.current === initialContextURL || !userCharactersLoaded) return;
    ref.current = initialContextURL;
    let value = ((text2) => {
      let value2 =
        typeof text2 == "string"
          ? text2.trimStart().match(DATA_URL_PATTERN)
          : null;
      if (!value2) return null;
      let [, text3, value3] = value2,
        [value4, ...items] = text3.split(";").map((item) => item.trim());
      if (!(value4 === "" || TEXT_MIME_PATTERN.test(value4))) return null;
      let matches = items.at(-1)?.toLowerCase() === "base64";
      try {
        var text4;
        let atobResult,
          value5,
          value6 = ((text5) => {
            let textEncoder = new TextEncoder(),
              items2 = [];
            for (let item of text5.split(PERCENT_ENCODED_SPLIT_PATTERN))
              if (PERCENT_ENCODED_BYTE_PATTERN.test(item))
                items2.push(parseInt(item.slice(1), 16));
              else
                for (let item2 of textEncoder.encode(item)) items2.push(item2);
            return Uint8Array.from(items2);
          })(value3),
          value7 = matches
            ? ((text4 = new TextDecoder().decode(value6)),
              (atobResult = atob(text4.replaceAll(" ", "+"))),
              Uint8Array.from(atobResult, (text5) => text5.charCodeAt(0)))
            : value6;
        return new TextDecoder(
          ((value5 = items.find((item) => /^charset=/i.test(item))),
          value5?.slice(8).replace(/^"(.*)"$/, "$1") || "utf-8"),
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
      let value2 = agent && findCharacterByID(agent);
      onNewChatRequested({
        clonedChat: {
          chatTitle,
          messages: [],
          preview: i18n._({
            id: "hIQkLb",
          }),
          createdAt: new Date(),
          updatedAt: new Date(),
          syncedAt: null,
          character: value2,
        },
        character: value2,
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
    <ReactJsxRuntime.Fragment>
      <AppDialog
        data-element-id="initial-context-error-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        showCloseButton={false}
        wide={true}
      >
        <Text
          as="h2"
          className="text-center"
          scale="xl"
          weight="bold"
          layout="row"
          extraClassName="justify-center space-x-2"
        >
          <span>
            <Trans id="O7Pt9v" />
          </span>
        </Text>
        <Stack my="2" textAlign="center" textSize="sm">
          <Trans id="W4JNTJ" />
        </Stack>
        <Stack
          mt="6"
          textAlign="center"
          gap="2"
          layout="row"
          align="center"
          justify="center"
        >
          <Button
            data-element-id="initial-context-error-close-button"
            onClick={() => setIsOpen(false)}
            variant="primaryFlat"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="space1"
            focusRing
            scale="sm"
            padding="md"
            border
            className="border-transparent shadow-sm focus:ring-blue-500 disabled:bg-gray-500"
          >
            <span>
              <Trans id="76gPWk" />
            </span>
          </Button>
        </Stack>
      </AppDialog>
    </ReactJsxRuntime.Fragment>
  );
}
