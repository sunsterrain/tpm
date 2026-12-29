import { Text } from "../../../../shared/ui/Text.tsx";
import { PluginIcon } from "../../../plugins/PluginIcon.tsx";
import { Trans } from "@lingui/react";
import { ToolCallSummary } from "./ToolCallSummary.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { PluginResultTile, PluginUsageRow, PluginUsageText } from "./ResponseBlockElements.tsx";
import type {
  READ_KB_DOCUMENT_PLUGIN,
  SEARCH_KB_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.ts";
import type { Message, Plugin, ToolCall } from "../../../../shared/types";
import type { MEMORY_PLUGIN } from "../../../agents/MemoryCommandRuntime.ts";
import type { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.ts";
import type { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.ts";
import type { ReactNode } from "react";

interface MessageToolUseProps {
  message: Message;
  functionInfo:
    | Plugin
    | typeof MEMORY_PLUGIN
    | typeof TOOLBOX_PLUGIN
    | typeof SEARCH_KB_PLUGIN
    | typeof READ_KB_DOCUMENT_PLUGIN
    | typeof ATTACHMENTS_PLUGIN
    | {
        id: string;
        uuid: string | null | undefined;
        title: ReactNode;
        emoji: any;
        iconURL: string | null | undefined;
      };
  toolArgumentsText: ReactNode;
  isToolVisible: any;
  getToolResultMessage: (toolCall: ToolCall) => any;
  lookupPluginByCallParam: (toolCall: ToolCall) => any;
  onToolCallClick: (value: { toolCall: ToolCall; message: Message }) => void;
}

/** The tools the reply called, each opening its details. */
export function MessageToolUse({
  message,
  functionInfo,
  toolArgumentsText,
  isToolVisible,
  getToolResultMessage,
  lookupPluginByCallParam,
  onToolCallClick,
}: MessageToolUseProps) {
  return (
    <>
      {message.function_call ? (
        <PluginUsageRow>
          <PluginResultTile>
            <PluginIcon size="regular" plugin={functionInfo} />
          </PluginResultTile>
          <PluginUsageText>
            <div>
              <Trans
                id="fgipLP"
                /* Using <0>{0}</0>... */ values={{
                  0: functionInfo?.title,
                }}
                components={{
                  0: <Text as="code" weight="semibold" />,
                }}
              />
            </div>
            <Stack fullWidth truncate>
              <i>{toolArgumentsText}</i>
            </Stack>
          </PluginUsageText>
        </PluginUsageRow>
      ) : null}
      {message.tool_calls && Array.isArray(message.tool_calls)
        ? message.tool_calls
            .filter((toolCall) => isToolVisible(toolCall))
            .map((toolCall, index) => {
              const toolResultMessage = getToolResultMessage?.(toolCall);
              const hasError = toolResultMessage?.format === "error";
              return (
                <ToolCallSummary
                  toolCall={toolCall}
                  hasError={hasError}
                  lookupPluginByCallParam={lookupPluginByCallParam}
                  onToolCallClick={() => {
                    onToolCallClick?.({
                      toolCall,
                      message,
                    });
                  }}
                  key={index}
                />
              );
            })
        : null}
    </>
  );
}
