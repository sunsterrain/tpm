import { CopyAndDownloadButtons } from "../../../shared/ui/CopyAndDownloadButtons.jsx";
import { formatMessagesAsTranscript } from "../conversation/messageText.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { BorderedPre } from "../ui/BorderedPre.jsx";

export function TranscriptExport({ chatData }) {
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
