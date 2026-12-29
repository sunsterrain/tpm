import type { ComponentProps, ReactNode } from "react";

import { PluginIcon } from "../../../plugins/PluginIcon.tsx";
import { Trans } from "@lingui/react";
import { ToolCallSummary } from "./ToolCallSummary.tsx";

import type { Message, Plugin, ToolCall } from "../../../../shared/types";

interface MessageToolUseProps {
  message: Message;
  functionInfo?: Plugin | null;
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
