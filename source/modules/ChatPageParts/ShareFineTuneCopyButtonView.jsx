import * as React from "react";
import * as Lodash from "lodash";
import { Highlight } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function ShareFineTuneCopyButtonView({ chatData }) {
  let [flag, setFlag] = React.useState(false),
    callback = () =>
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
        <Trans id="_hc_Aq" />
      </Stack>
      <Stack textAlign="center" spaceX="2">
        <Button
          data-element-id="share-fine-tune-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(callback());
            setFlag(true);
            setTimeout(() => {
              setFlag(false);
            }, 2e3);
          }}
          variant="outline"
          rounded="full"
          weight="semibold"
          scale="sm"
          padding="tight"
        >
          {flag
            ? i18n._({
                id: "PiH3UR",
              })
            : i18n._({
                id: "EXTouI",
              })}
        </Button>
        <Button
          data-element-id="share-fine-tune-download-button"
          onClick={() => {
            let element = window.document.createElement("a");
            element.setAttribute(
              "href",
              "data:application/json;charset=utf-8," +
                encodeURIComponent(callback()),
            );
            element.setAttribute(
              "download",
              `messages-${chatData.chatID}.json`,
            );
            element.click();
          }}
          variant="outline"
          rounded="full"
          weight="semibold"
          scale="sm"
          padding="tight"
        >
          <Trans id="egdeNe" />
        </Button>
      </Stack>
      <Highlight.U language="json">{callback()}</Highlight.U>
    </div>
  );
}
