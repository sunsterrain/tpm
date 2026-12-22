import * as React from "react";
import "../ChatPage.jsx";
import { formatMessagesAsTranscript } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { BorderedPre } from "../components/common/BorderedPre.jsx";
export function TextShareCopyButtonView({ chatData }) {
  let [flag, setFlag] = React.useState(false),
    callback = () => formatMessagesAsTranscript(chatData.messages);
  return (
    <div>
      <Stack textAlign="center" weight="semibold" my="5">
        <Trans id="AfcPqM" />
      </Stack>
      <Stack textAlign="center" spaceX="2">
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
      </Stack>
      <BorderedPre>{callback()}</BorderedPre>
    </div>
  );
}
