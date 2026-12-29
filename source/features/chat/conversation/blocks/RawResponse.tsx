import { RawContentPreview } from "../../../../shared/ui/RawContentPreview.tsx";
import { Trans } from "@lingui/react";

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
          <div className="text-gray-500 text-xs mb-1">
            <Trans id="Raw response:" />
          </div>
          <RawContentPreview rawContent={rawContent} />
        </>
      ) : null}
      {rendersTools && message.function_call ? (
        <>
          <div className="text-gray-500 text-xs mb-1">
            <Trans
              id="Function Call: <0>{functionCallName}</0>"
              values={{
                functionCallName: message.function_call.name,
              }}
              components={{
                0: <code className="font-semibold" />,
              }}
            />
          </div>
          <RawContentPreview rawContent={message.function_call?.arguments} />
        </>
      ) : null}
      {rendersTools && message.tool_calls ? (
        <>
          <div className="text-gray-500 text-xs mb-1">
            <Trans id="Tool Call:" />
          </div>
          <RawContentPreview rawContent={JSON.stringify(message.tool_calls, null, 2)} />
        </>
      ) : null}
    </div>
  );
}
