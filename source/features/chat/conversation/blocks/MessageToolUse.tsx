import type { ComponentProps, ReactNode } from "react";

import { PluginIcon } from "../../../plugins/PluginIcon.tsx";
import { Trans } from "@lingui/react";
import { ToolCallSummary } from "./ToolCallSummary.tsx";

import type {
  READ_KB_DOCUMENT_PLUGIN,
  SEARCH_KB_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.ts";
import type { Message, Plugin, ToolCall } from "../../../../shared/types";
import type { MEMORY_PLUGIN } from "../../../agents/MemoryCommandRuntime.ts";
import type { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.ts";
import type { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.ts";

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
  getToolResultMessage?: (toolCall: ToolCall) => any;
  lookupPluginByCallParam?: (toolCall: ToolCall) => any;
  onToolCallClick?: (value: { toolCall: ToolCall; message: Message }) => void;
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
        <div className="flex items-start justify-start gap-2 w-full">
          <PluginResultTile>
            <PluginIcon size="regular" plugin={functionInfo} />
          </PluginResultTile>
          <div className="text-xs text-slate-600 dark:text-slate-400 truncate w-full">
            <div>
              <Trans
                id="Using <0>{0}</0>..."
                values={{
                  0: functionInfo?.title,
                }}
                components={{
                  0: <code className="font-semibold" />,
                }}
              />
            </div>
            <div className="w-full truncate">
              <i>{toolArgumentsText}</i>
            </div>
          </div>
        </div>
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

function PluginResultTile(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-gray-200 dark:bg-gray-700 h-9 w-9 flex items-center justify-center rounded-md overflow-hidden group text-gray-500 transition-all flex-none active:bg-gray-200"
      {...props}
    />
  );
}
