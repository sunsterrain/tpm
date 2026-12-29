import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { Trans } from "@lingui/react";
import { useState, type ComponentProps } from "react";

import { ClampedItemDescription } from "../../shared/ui/text/ClampedItemDescription.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function McpToolsItem(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-start flex-1 min-w-0 gap-2 bg-slate-50 dark:bg-white/5 p-3 rounded-xl overflow-hidden"
      {...props}
    />
  );
}

function McpToolsItemShowMoreButton(props: ButtonProps) {
  return (
    <Button
      variant="linkHover"
      className="bottom-0 end-0 text-xs absolute focus:outline-none bg-gray-50 ps-1 hover:underline focus:ring-blue-500 dark:hover:text-blue-300 dark:bg-gray-800 focus:ring-2 focus:ring-offset-1 [box-shadow:-4px_0_4px_4px_rgba(249,250,251,1)] dark:[box-shadow:-4px_0_4px_4px_rgba(31,41,55,1)]"
      {...props}
    />
  );
}

/** A tool as an MCP server lists it. */
interface McpTool {
  name: string;
  title?: string;
  description?: string;
  annotations?: { title?: string; readOnlyHint?: boolean; destructiveHint?: boolean };
}

interface McpToolsListProps {
  tools: McpTool[];
  disabledToolNames?: any[];
  disabled?: boolean;
  onChange: (event: any[]) => void;
}

export function McpToolsList({
  tools,
  disabledToolNames = [],
  disabled = false,
  onChange,
}: McpToolsListProps) {
  const [expandedTools, setExpandedTools] = useState<Set<string>>(new Set());
  if (!tools || tools.length === 0) return null;
  const length = tools.length;
  return (
    <div>
      <h5 className="text-slate-900 dark:text-white font-semibold mb-3">
        <Trans
          id="Tools ({toolsCount})"
          values={{
            toolsCount: length,
          }}
        />
      </h5>
      <div className="space-y-2">
        {tools.map((tool, index) => {
          const toolKey = `${tool.name || index}`;
          const isExpanded = expandedTools.has(toolKey);
          const enabled = !disabledToolNames.includes(tool.name);
          return (
            <McpToolsItem
              data-element-id="mcp-tools-item"
              data-element-key={tool.name}
              key={tool.name || index}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <ConfigurableToggleSwitch
                    data-element-id="mcp-tools-item-toggle"
                    enabled={enabled}
                    setEnabled={(enabled) => {
                      const name = tool.name;
                      const disabledNames = disabledToolNames || [];
                      const updatedDisabledToolNames = enabled
                        ? disabledNames.filter((item) => item !== name)
                        : [...disabledNames, name];
                      onChange?.(updatedDisabledToolNames);
                    }}
                    locked={disabled}
                    label={
                      <div className="flex items-center gap-2 flex-wrap">
                        <span>{tool.annotations?.title || tool.name}</span>
                        {tool.annotations?.readOnlyHint && (
                          <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-md">
                            <Trans id="Read-only" />
                          </span>
                        )}
                        {tool.annotations?.destructiveHint && (
                          <span className="text-xs px-2 py-0.5 text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-900 rounded-md">
                            <Trans id="Destructive" />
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
                    {tool.description.length > 100 && !isExpanded ? (
                      <div className="relative">
                        <ClampedItemDescription className="whitespace-normal">
                          {tool.description}
                        </ClampedItemDescription>
                        <McpToolsItemShowMoreButton
                          data-element-id="mcp-tools-item-show-more-button"
                          onClick={() => {
                            setExpandedTools((previousState) => {
                              const previousStateSet = new Set(previousState);
                              previousStateSet.add(toolKey);
                              return previousStateSet;
                            });
                          }}
                        >
                          <Trans id="Show more" />
                        </McpToolsItemShowMoreButton>
                      </div>
                    ) : (
                      <>
                        <p
                          className={`text-slate-600 dark:text-slate-400 text-xs whitespace-pre-wrap break-words ${!isExpanded ? "line-clamp-2" : ""}`}
                        >
                          {tool.description}
                        </p>
                        {tool.description.length > 100 && isExpanded && (
                          <Button
                            variant="linkHover"
                            className="text-xs focus:outline-none hover:underline focus:ring-blue-500 dark:hover:text-blue-300 mt-1 focus:ring-2 focus:ring-offset-1"
                            data-element-id="mcp-tools-item-show-less-button"
                            onClick={() => {
                              setExpandedTools((previousState) => {
                                const previousStateSet = new Set(previousState);
                                previousStateSet.delete(toolKey);
                                return previousStateSet;
                              });
                            }}
                          >
                            <Trans id="Show less" />
                          </Button>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </McpToolsItem>
          );
        })}
      </div>
    </div>
  );
}
