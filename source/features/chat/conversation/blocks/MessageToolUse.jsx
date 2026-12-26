import { Text } from "../../../../shared/ui/Text.jsx";
import { PluginIcon } from "../../../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { ToolCallSummary } from "./ToolCallSummary.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { PluginResultTile, PluginUsageRow, PluginUsageText } from "./ResponseBlockElements.jsx";

/** The tools the reply called, each opening its details. */
export function MessageToolUse({
  message,
  functionInfo,
  toolArgumentsText,
  isToolVisible,
  getToolResultMessage,
  lookupPluginByCallParam,
  onToolCallClick,
}) {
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
