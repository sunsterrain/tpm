import * as React from "react";
import * as Lodash from "lodash";
import { Highlight } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { PillButton } from "../components/common/PillButton.jsx";
export function ShareFineTuneCopyButtonView({ chatData }) {
  let [state, setState] = React.useState(!1),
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
        <PillButton
          data-element-id="share-fine-tune-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(callback());
            setState(!0);
            setTimeout(() => {
              setState(!1);
            }, 2e3);
          }}
        >
          {state
            ? i18n._({
                id: "PiH3UR",
              })
            : i18n._({
                id: "EXTouI",
              })}
        </PillButton>
        <PillButton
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
        >
          <Trans id="egdeNe" />
        </PillButton>
      </Stack>
      <Highlight.U language="json">{callback()}</Highlight.U>
    </div>
  );
}
