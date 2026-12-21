import * as React from "react";
import * as Lodash from "lodash";
import { Highlight } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
export function ShareFineTuneCopyButtonView({ chatData }) {
  let [t, s] = React.useState(!1),
    a = () =>
      JSON.stringify({
        messages: chatData.messages.map((e) =>
          Lodash.default.pick(e, ["role", "content", "function_call", "name"]),
        ),
      });
  return (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id="_hc_Aq" />
      </div>
      <div className="text-center space-x-2">
        <button
          data-element-id="share-fine-tune-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(a());
            s(!0);
            setTimeout(() => {
              s(!1);
            }, 2e3);
          }}
          className="rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          {t
            ? i18n._({
                id: "PiH3UR",
              })
            : i18n._({
                id: "EXTouI",
              })}
        </button>
        <button
          data-element-id="share-fine-tune-download-button"
          onClick={() => {
            let t = window.document.createElement("a");
            t.setAttribute(
              "href",
              "data:application/json;charset=utf-8," + encodeURIComponent(a()),
            );
            t.setAttribute("download", `messages-${chatData.chatID}.json`);
            t.click();
          }}
          className="rounded-full bg-white py-1 px-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
        >
          <Trans id="egdeNe" />
        </button>
      </div>
      <Highlight.U language="json">{a()}</Highlight.U>
    </div>
  );
}
