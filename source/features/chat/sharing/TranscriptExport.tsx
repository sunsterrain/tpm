import type { Chat } from "../../../shared/types";
import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.tsx";
import { formatMessagesAsTranscript } from "../conversation/messageText.ts";
import { Trans } from "@lingui/react";

import { BorderedPre } from "../ui/BorderedPre.tsx";

export function TranscriptExport({ chatData }: { chatData: Chat }) {
  const getMessagesAsTranscript = () => formatMessagesAsTranscript(chatData.messages);
  return (
    <div>
      <div className="text-center font-semibold my-5">
        <Trans id=" Here is your chat transcript:" />
      </div>
      <CopyAndDownloadButtons
        elementIdPrefix="text-share"
        getText={getMessagesAsTranscript}
        mimeType="text/plain"
        fileName={`chat-${chatData.chatID}.md`}
        downloadLabel={<Trans id="Download .md" />}
      />
      <BorderedPre>{getMessagesAsTranscript()}</BorderedPre>
    </div>
  );
}
