import { useState } from "react";
import "../ChatPage.jsx";
import { formatMessagesAsTranscript } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { PillButton } from "../components/ui/PillButton.jsx";
import { BorderedPre } from "../components/common/BorderedPre.jsx";
export function TextShareCopyButton({ chatData }) {
  const [isCopied, setIsCopied] = useState(false);
  const getMessagesAsTranscript = () =>
    formatMessagesAsTranscript(chatData.messages);
  return (
    <div>
      <Stack textAlign="center" weight="semibold" my="5">
        <Trans id="AfcPqM" /* Here is your chat transcript: */ />
      </Stack>
      <Stack textAlign="center" spaceX="2">
        <PillButton
          data-element-id="text-share-copy-button"
          onClick={() => {
            navigator.clipboard.writeText(getMessagesAsTranscript());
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
          data-element-id="text-share-download-button"
          onClick={() => {
            const element = window.document.createElement("a");
            element.setAttribute(
              "href",
              "data:text/plain;charset=utf-8," +
                encodeURIComponent(getMessagesAsTranscript()),
            );
            element.setAttribute("download", `chat-${chatData.chatID}.md`);
            element.click();
          }}
        >
          <Trans id="zQtsZm" /* Download .md */ />
        </PillButton>
      </Stack>
      <BorderedPre>{getMessagesAsTranscript()}</BorderedPre>
    </div>
  );
}
