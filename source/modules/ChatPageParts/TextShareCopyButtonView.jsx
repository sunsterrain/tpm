import * as React from "react";
import "../ChatPage.jsx";
import { formatMessagesAsTranscript } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function TextShareCopyButtonView({ chatData }) {
  let [flag, setFlag] = React.useState(false),
    callback = () => formatMessagesAsTranscript(chatData.messages);
  return (
    <div>
      <Stack textAlign="center" weight="semibold" className="my-5">
        <Trans id="AfcPqM" />
      </Stack>
      <div className="text-center space-x-2">
        <Button
          data-element-id="text-share-copy-button"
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
          variant="outline"
          rounded="full"
          weight="semibold"
          scale="sm"
          padding="tight"
        >
          <Trans id="zQtsZm" />
        </Button>
      </div>
      <pre className="bg-gray-200 border border-gray-200 rounded-lg overflow-auto p-4 whitespace-pre-line my-4 dark:bg-zinc-800 dark:border-gray-700 max-h-[200px]">
        {callback()}
      </pre>
    </div>
  );
}
