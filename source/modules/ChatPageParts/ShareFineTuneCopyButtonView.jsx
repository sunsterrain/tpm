import * as React from "react";
import * as Lodash from "lodash";
import { Highlight } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { PillButton } from "../components/buttons/PrimaryButtons.jsx";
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
      <div className="text-center font-semibold my-5">
        <Trans id="_hc_Aq" />
      </div>
      <div className="text-center space-x-2">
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
      </div>
      <Highlight.U language="json">{callback()}</Highlight.U>
    </div>
  );
}
