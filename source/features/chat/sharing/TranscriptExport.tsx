import type { Chat } from "../../../shared/types";
import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.tsx";
import { formatMessagesAsTranscript } from "../conversation/messageText.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { BorderedPre } from "../ui/BorderedPre.tsx";

export function TranscriptExport({ chatData }: { chatData: Chat }) {
  const getMessagesAsTranscript = () => formatMessagesAsTranscript(chatData.messages);
  return (
    <div>
      <Stack textAlign="center" weight="semibold" my="5">
        <Trans id="AfcPqM" /* Here is your chat transcript: */ />
      </Stack>
      <CopyAndDownloadButtons
        elementIdPrefix="text-share"
        getText={getMessagesAsTranscript}
        mimeType="text/plain"
        fileName={`chat-${chatData.chatID}.md`}
        downloadLabel={<Trans id="zQtsZm" /* Download .md */ />}
      />
      <BorderedPre>{getMessagesAsTranscript()}</BorderedPre>
    </div>
  );
}
