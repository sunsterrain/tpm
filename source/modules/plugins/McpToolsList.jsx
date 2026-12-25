import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";

import { Paragraph } from "../components/ui/Paragraph.jsx";

import { ClampedItemDescription } from "../components/text/ClampedItemDescription.jsx";
import {
  DestructiveText,
  McpToolsItem,
  McpToolsItemShowLessButton,
  McpToolsItemShowMoreButton,
  ReadOnlyText,
} from "./McpToolsListElements.jsx";
function McpToolsList({
  tools,
  disabledToolNames = [],
  disabled = false,
  onChange,
}) {
  const [expandedTools, setExpandedTools] = useState(new Set());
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
          const isExpanded = expandedTools.has(text);
          const enabled = !disabledToolNames.includes(tool.name);
          return (
            <McpToolsItem
              data-element-id="mcp-tools-item"
              data-element-key={tool.name}
              key={tool.name || index}
            >
              <Stack grow minZero>
                <Row gap="2" wrapItems mb="2">
                  <ConfigurableToggleSwitch
                    data-element-id="mcp-tools-item-toggle"
                    enabled={enabled}
                    setEnabled={(enabled) => {
                      const name = tool.name;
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
                          <ReadOnlyText>
                            <Trans id="6pSHJ5" /* Read-only */ />
                          </ReadOnlyText>
                        )}
                        {tool.annotations?.destructiveHint && (
                          <DestructiveText>
                            <Trans id="MmvxuN" /* Destructive */ />
                          </DestructiveText>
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
                        <ClampedItemDescription className="whitespace-normal">
                          {tool.description}
                        </ClampedItemDescription>
                        <McpToolsItemShowMoreButton
                          data-element-id="mcp-tools-item-show-more-button"
                          onClick={() => {
                            setExpandedTools((previousState) => {
                              const previousStateSet = new Set(previousState);
                              previousStateSet.add(text);
                              return previousStateSet;
                            });
                          }}
                        >
                          <Trans id="fMPkxb" /* Show more */ />
                        </McpToolsItemShowMoreButton>
                      </Stack>
                    ) : (
                      <>
                        <Paragraph
                          tone="body"
                          scale="xs"
                          wrapText="keepAndWrap"
                          lineClamp={!isExpanded ? "2" : undefined}
                        >
                          {tool.description}
                        </Paragraph>
                        {tool.description.length > 100 && isExpanded && (
                          <McpToolsItemShowLessButton
                            data-element-id="mcp-tools-item-show-less-button"
                            onClick={() => {
                              setExpandedTools((previousState) => {
                                const previousStateSet = new Set(previousState);
                                previousStateSet.delete(text);
                                return previousStateSet;
                              });
                            }}
                          >
                            <Trans id="6lGV3K" /* Show less */ />
                          </McpToolsItemShowLessButton>
                        )}
                      </>
                    )}
                  </Stack>
                )}
              </Stack>
            </McpToolsItem>
          );
        })}
      </Stack>
    </div>
  );
}
export { McpToolsList };
