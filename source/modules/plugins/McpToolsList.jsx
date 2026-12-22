import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
function McpToolsList({
  tools,
  disabledToolNames = [],
  disabled = false,
  onChange,
}) {
  let [state, setState] = React.useState(new Set());
  if (!tools || tools.length === 0) return null;
  let length = tools.length;
  return (
    <div>
      <h5 className="font-semibold text-slate-900 dark:text-white mb-3">
        <Trans
          id="RcbSmw"
          values={{
            toolsCount: length,
          }}
        />
      </h5>
      <Stack space="2">
        {tools.map((tool, index) => {
          let text = `${tool.name || index}`,
            value = state.has(text),
            enabled = !disabledToolNames.includes(tool.name);
          return (
            <Stack
              data-element-id="mcp-tools-item"
              data-element-key={tool.name}
              grow
              minZero
              layout="row"
              align="start"
              gap="2"
              className="bg-slate-50 dark:bg-white/5"
              padding="3"
              rounded="xl"
              overflow="hidden"
              key={tool.name || index}
            >
              <Stack grow minZero>
                <Stack layout="row" align="center" gap="2" wrapItems mb="2">
                  <ConfigurableToggleSwitch
                    data-element-id="mcp-tools-item-toggle"
                    enabled={enabled}
                    setEnabled={(value2) => {
                      var name;
                      let items, items2;
                      name = tool.name;
                      items = disabledToolNames || [];
                      items2 = value2
                        ? items.filter((item) => item !== name)
                        : [...items, name];
                      return void onChange?.(items2);
                    }}
                    locked={disabled}
                    label={
                      <Stack layout="row" align="center" gap="2" wrapItems>
                        <span>{tool.annotations?.title || tool.name}</span>
                        {tool.annotations?.readOnlyHint && (
                          <Text
                            scale="xs"
                            px="2"
                            py="0.5"
                            className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                            rounded="md"
                          >
                            <Trans id="6pSHJ5" />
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
                            <Trans id="MmvxuN" />
                          </Text>
                        )}
                      </Stack>
                    }
                    labelOrder="last"
                    size="small"
                  />
                </Stack>
                {tool.description && (
                  <Stack mt="1">
                    {tool.description.length > 100 && !value ? (
                      <Stack position="relative">
                        <Text
                          as="p"
                          tone="body"
                          scale="xs"
                          className={joinClassNames(
                            "line-clamp-2 break-words whitespace-normal",
                          )}
                        >
                          {tool.description}
                        </Text>
                        <button
                          data-element-id="mcp-tools-item-show-more-button"
                          onClick={() => {
                            setState((previousState) => {
                              let set = new Set(previousState);
                              set.add(text);
                              return set;
                            });
                          }}
                          className="absolute end-0 bottom-0 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline bg-gray-50 dark:bg-gray-800 ps-1 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500 [box-shadow:-4px_0_4px_4px_rgba(249,250,251,1)] dark:[box-shadow:-4px_0_4px_4px_rgba(31,41,55,1)]"
                        >
                          <Trans id="fMPkxb" />
                        </button>
                      </Stack>
                    ) : (
                      <ReactJsxRuntime.Fragment>
                        <Text
                          as="p"
                          tone="body"
                          scale="xs"
                          className={joinClassNames(
                            "break-words whitespace-pre-wrap",
                            !value && "line-clamp-2",
                          )}
                        >
                          {tool.description}
                        </Text>
                        {tool.description.length > 100 && value && (
                          <button
                            data-element-id="mcp-tools-item-show-less-button"
                            onClick={() => {
                              setState((previousState) => {
                                let set = new Set(previousState);
                                set.delete(text);
                                return set;
                              });
                            }}
                            className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline mt-1 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-blue-500"
                          >
                            <Trans id="6lGV3K" />
                          </button>
                        )}
                      </ReactJsxRuntime.Fragment>
                    )}
                  </Stack>
                )}
              </Stack>
            </Stack>
          );
        })}
      </Stack>
    </div>
  );
}
export { McpToolsList };
