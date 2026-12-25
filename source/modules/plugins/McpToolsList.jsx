import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
function McpToolsList({
  tools,
  disabledToolNames = [],
  disabled = false,
  onChange,
}) {
  const [state, setState] = useState(new Set());
  if (!tools || tools.length === 0) return null;
  const length = tools.length;
  return (
    <div>
      <h5 className="font-semibold text-slate-900 dark:text-white mb-3">
        <Trans
          id="RcbSmw"
          /* Tools ({toolsCount}) */ values={{
            toolsCount: length,
          }}
        />
      </h5>
      <Stack space="2">
        {tools.map((tool, index) => {
          const text = `${tool.name || index}`;
          const isExpanded = state.has(text);
          const enabled = !disabledToolNames.includes(tool.name);
          return (
            <Row
              data-element-id="mcp-tools-item"
              data-element-key={tool.name}
              grow
              minZero
              align="start"
              gap="2"
              className="bg-slate-50 dark:bg-white/5"
              padding="3"
              rounded="xl"
              overflow="hidden"
              key={tool.name || index}
            >
              <Stack grow minZero>
                <Row gap="2" wrapItems mb="2">
                  <ConfigurableToggleSwitch
                    data-element-id="mcp-tools-item-toggle"
                    enabled={enabled}
                    setEnabled={(enabled) => {
                      let name;
                      name = tool.name;
                      const items = disabledToolNames || [];
                      const updatedDisabledToolNames = enabled
                        ? items.filter((item) => item !== name)
                        : [...items, name];
                      onChange?.(updatedDisabledToolNames);
                    }}
                    locked={disabled}
                    label={
                      <Row gap="2" wrapItems>
                        <span>{tool.annotations?.title || tool.name}</span>
                        {tool.annotations?.readOnlyHint && (
                          <Text
                            scale="xs"
                            px="2"
                            py="0.5"
                            className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                            rounded="md"
                          >
                            <Trans id="6pSHJ5" /* Read-only */ />
                          </Text>
                        )}
                        {tool.annotations?.destructiveHint && (
                          <Text
                            scale="xs"
                            px="2"
                            py="0.5"
                            className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300"
                            rounded="md"
                          >
                            <Trans id="MmvxuN" /* Destructive */ />
                          </Text>
                        )}
                      </Row>
                    }
                    labelOrder="last"
                    size="small"
                  />
                </Row>
                {tool.description && (
                  <Stack mt="1">
                    {tool.description.length > 100 && !isExpanded ? (
                      <Stack position="relative">
                        <Paragraph
                          tone="body"
                          scale="xs"
                          className={joinClassNames(
                            "line-clamp-2 break-words whitespace-normal",
                          )}
                        >
                          {tool.description}
                        </Paragraph>
                        <button
                          data-element-id="mcp-tools-item-show-more-button"
                          onClick={() => {
                            setState((previousState) => {
                              const set = new Set(previousState);
                              set.add(text);
                              return set;
                            });
                          }}
                          className="absolute end-0 bottom-0 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline bg-gray-50 dark:bg-gray-800 ps-1 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 [box-shadow:-4px_0_4px_4px_rgba(249,250,251,1)] dark:[box-shadow:-4px_0_4px_4px_rgba(31,41,55,1)]"
                        >
                          <Trans id="fMPkxb" /* Show more */ />
                        </button>
                      </Stack>
                    ) : (
                      <>
                        <Paragraph
                          tone="body"
                          scale="xs"
                          className={joinClassNames(
                            "break-words whitespace-pre-wrap",
                            !isExpanded && "line-clamp-2",
                          )}
                        >
                          {tool.description}
                        </Paragraph>
                        {tool.description.length > 100 && isExpanded && (
                          <button
                            data-element-id="mcp-tools-item-show-less-button"
                            onClick={() => {
                              setState((previousState) => {
                                const set = new Set(previousState);
                                set.delete(text);
                                return set;
                              });
                            }}
                            className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline mt-1 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                          >
                            <Trans id="6lGV3K" /* Show less */ />
                          </button>
                        )}
                      </>
                    )}
                  </Stack>
                )}
              </Stack>
            </Row>
          );
        })}
      </Stack>
    </div>
  );
}
export { McpToolsList };
