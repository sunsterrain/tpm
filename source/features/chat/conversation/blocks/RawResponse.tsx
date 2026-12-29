import { Text } from "../../../../shared/ui/Text.tsx";
import { RawContentPreview } from "../../../../shared/ui/RawContentPreview.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import type { Message } from "../../../../shared/types";

interface RawResponseProps {
  message: Message;
  rawContent: string;
  rendersTools: boolean;
}

/** The reply as the provider sent it, before formatting. */
export function RawResponse({ message, rawContent, rendersTools }: RawResponseProps) {
  return (
    <div>
      {message.content !== null ? (
        <>
          <Stack tone="captionGray" textSize="xs" mb="1">
            <Trans id="Fi2lyo" /* Raw response: */ />
          </Stack>
          <RawContentPreview rawContent={rawContent} />
        </>
      ) : null}
      {rendersTools && message.function_call ? (
        <>
          <Stack tone="captionGray" textSize="xs" mb="1">
            <Trans
              id="to1iY8"
              /* Function Call: <0>{functionCallName}</0> */ values={{
                functionCallName: message.function_call.name,
              }}
              components={{
                0: <Text as="code" weight="semibold" />,
              }}
            />
          </Stack>
          <RawContentPreview rawContent={message.function_call?.arguments} />
        </>
      ) : null}
      {rendersTools && message.tool_calls ? (
        <>
          <Stack tone="captionGray" textSize="xs" mb="1">
            <Trans id="d8cGhk" /* Tool Call: */ />
          </Stack>
          <RawContentPreview rawContent={JSON.stringify(message.tool_calls, null, 2)} />
        </>
      ) : null}
    </div>
  );
}
