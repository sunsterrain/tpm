import { PluginIcon } from "../../../plugins/PluginIcon.jsx";
import { Trans } from "@lingui/react";
import { ToolUseDetailsButton } from "./ToolUseDetailsButton.jsx";
import { Stack } from "../../../../shared/ui/Stack.jsx";
import { PluginResultTile, Using00Row, Using00Section } from "./ResponseBlockElements.jsx";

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
        <Using00Row>
          <PluginResultTile>
            <PluginIcon size="regular" plugin={functionInfo} />
          </PluginResultTile>
          <Using00Section>
            <div>
              <Trans
                id="fgipLP"
                /* Using <0>{0}</0>... */ values={{
                  0: functionInfo?.title,
                }}
                components={{
                  0: <code className="font-semibold" />,
                }}
              />
            </div>
            <Stack fullWidth truncate>
              <i>{toolArgumentsText}</i>
            </Stack>
          </Using00Section>
        </Using00Row>
      ) : null}
      {message.tool_calls && Array.isArray(message.tool_calls)
        ? message.tool_calls
            .filter((toolCall) => isToolVisible(toolCall))
            .map((toolCall, index) => {
              const toolResultMessage = getToolResultMessage?.(toolCall);
              const hasError = toolResultMessage?.format === "error";
              return (
                <ToolUseDetailsButton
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
