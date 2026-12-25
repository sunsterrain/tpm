import { useState } from "react";
import * as Lodash from "lodash";
import "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { PillButton } from "../components/ui/PillButton.jsx";
import { Highlight as SharedHighlight } from "../Highlight.jsx";
export function ShareFineTuneCopyButton({ chatData }) {
  const [isCopied, setIsCopied] = useState(false);
  const getJson = () =>
    JSON.stringify({
      messages: chatData.messages.map((message) =>
        Lodash.default.pick(message, [
          "role",
          "content",
          "function_call",
          "name",
        ]),
      ),
    });
  return (
    <div>
      <Stack textAlign="center" weight="semibold" my="5">
        <Trans id="_hc_Aq" /* Here is your messages in JSON: */ />
      </Stack>
      <Stack textAlign="center" spaceX="2">
        <PillButton
          data-element-id="share-fine-tune-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(getJson());
            setIsCopied(true);
            setTimeout(() => {
              setIsCopied(false);
            }, 2e3);
          }}
        >
          {isCopied
            ? i18n._({
                id: "PiH3UR" /* Copied! */,
              })
            : i18n._({
                id: "EXTouI" /* Copy Content */,
              })}
        </PillButton>
        <PillButton
          data-element-id="share-fine-tune-download-button"
          onClick={() => {
            const element = window.document.createElement("a");
            element.setAttribute(
              "href",
              "data:application/json;charset=utf-8," +
                encodeURIComponent(getJson()),
            );
            element.setAttribute(
              "download",
              `messages-${chatData.chatID}.json`,
            );
            element.click();
          }}
        >
          <Trans id="egdeNe" /* Download .json */ />
        </PillButton>
      </Stack>
      <SharedHighlight language="json">{getJson()}</SharedHighlight>
    </div>
  );
}
