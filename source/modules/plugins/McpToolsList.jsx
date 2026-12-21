import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack2 } from "../components/layout/Stack.jsx";
import { McpToolsItem } from "../components/layout/McpToolsItem.jsx";
import { McpToolsItemShowMoreButton } from "../components/buttons/McpToolsItemShowMoreButton.jsx";
import { McpToolsItemShowLessButton } from "../components/buttons/McpToolsItemShowLessButton.jsx";
function McpToolsList({
  tools,
  disabledToolNames = [],
  disabled = false,
  onChange,
}) {
  let [state, setState] = React.useState(new Set());
  if (!tools || 0 === tools.length) return null;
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
      <Stack2>
        {tools.map((tool, index) => {
          let text = `${tool.name || index}`,
            value = state.has(text),
            enabled = !disabledToolNames.includes(tool.name);
          return (
            <McpToolsItem data-element-key={tool.name} key={tool.name || index}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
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
                      <div className="flex items-center gap-2 flex-wrap">
                        <span>{tool.annotations?.title || tool.name}</span>
                        {tool.annotations?.readOnlyHint && (
                          <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-md">
                            <Trans id="6pSHJ5" />
                          </span>
                        )}
                        {tool.annotations?.destructiveHint && (
                          <span className="text-xs px-2 py-0.5 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">
                            <Trans id="MmvxuN" />
                          </span>
                        )}
                      </div>
                    }
                    labelOrder="last"
                    size="small"
                  />
                </div>
                {tool.description && (
                  <div className="mt-1">
                    {tool.description.length > 100 && !value ? (
                      <div className="relative">
                        <p
                          className={joinClassNames(
                            "text-xs text-slate-600 dark:text-slate-400 line-clamp-2 break-words whitespace-normal",
                          )}
                        >
                          {tool.description}
                        </p>
                        <McpToolsItemShowMoreButton
                          onClick={() => {
                            setState((previousState) => {
                              let set = new Set(previousState);
                              set.add(text);
                              return set;
                            });
                          }}
                        >
                          <Trans id="fMPkxb" />
                        </McpToolsItemShowMoreButton>
                      </div>
                    ) : (
                      <ReactJsxRuntime.Fragment>
                        <p
                          className={joinClassNames(
                            "text-xs text-slate-600 dark:text-slate-400 break-words whitespace-pre-wrap",
                            !value && "line-clamp-2",
                          )}
                        >
                          {tool.description}
                        </p>
                        {tool.description.length > 100 && value && (
                          <McpToolsItemShowLessButton
                            onClick={() => {
                              setState((previousState) => {
                                let set = new Set(previousState);
                                set.delete(text);
                                return set;
                              });
                            }}
                          >
                            <Trans id="6lGV3K" />
                          </McpToolsItemShowLessButton>
                        )}
                      </ReactJsxRuntime.Fragment>
                    )}
                  </div>
                )}
              </div>
            </McpToolsItem>
          );
        })}
      </Stack2>
    </div>
  );
}
export { McpToolsList };
