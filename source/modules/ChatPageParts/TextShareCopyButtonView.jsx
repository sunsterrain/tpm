import * as React from "react";
import "../ChatPage.jsx";
import { formatMessagesAsTranscript } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { PillButton } from "../components/buttons/PrimaryButtons.jsx";
export function TextShareCopyButtonView({ chatData }) {
  let [flag, setFlag] = React.useState(false),
    callback = () => formatMessagesAsTranscript(chatData.messages);
  return (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id="AfcPqM" />
      </div>
      <div className="text-center space-x-2">
        <PillButton
          data-element-id="text-share-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(callback());
            setFlag(true);
            setTimeout(() => {
              setFlag(false);
            }, 2e3);
          }}
        >
          {flag
            ? i18n._({
                id: "PiH3UR",
              })
            : i18n._({
                id: "EXTouI",
              })}
        </PillButton>
        <PillButton
          data-element-id="text-share-download-button"
          onClick={() => {
            let element = window.document.createElement("a");
            element.setAttribute(
              "href",
              "data:text/plain;charset=utf-8," + encodeURIComponent(callback()),
            );
            element.setAttribute("download", `chat-${chatData.chatID}.md`);
            element.click();
          }}
        >
          <Trans id="zQtsZm" />
        </PillButton>
      </div>
      <pre className="bg-gray-200 border border-gray-200 rounded-lg overflow-auto p-4 whitespace-pre-line my-4 dark:bg-zinc-800 dark:border-gray-700 max-h-[200px]">
        {callback()}
      </pre>
    </div>
  );
}
