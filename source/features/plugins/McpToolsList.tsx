import { Text } from "../../shared/ui/Text.tsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ClampedItemDescription } from "../../shared/ui/text/ClampedItemDescription.tsx";
import {
  DestructiveText,
  McpToolsItem,
  McpToolsItemShowLessButton,
  McpToolsItemShowMoreButton,
  ReadOnlyText,
} from "./McpToolsListElements.tsx";

interface McpToolsListProps {
  tools: any[];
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
      <Text as="h5" tone="strong" weight="semibold" mb="3">
        <Trans
          id="RcbSmw"
          /* Tools ({toolsCount}) */ values={{
            toolsCount: length,
          }}
        />
      </Text>
      <Stack space="2">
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
              <Stack grow minZero>
                <Row gap="2" wrapItems mb="2">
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
                        <ClampedItemDescription whitespace="normal">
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
                                previousStateSet.delete(toolKey);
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
