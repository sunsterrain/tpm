import { Text } from "../../shared/ui/Text.tsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ClampedItemDescription } from "../../shared/ui/text/ClampedItemDescription.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function McpToolsItem(props: ComponentProps<typeof Row>) {
  return (
    <Row
      grow
      minZero
      align="start"
      gap="2"
      fill="mist"
      padding="3"
      rounded="xl"
      overflow="hidden"
      {...props}
    />
  );
}

function ReadOnlyText(props: TextProps) {
  return (
    <Text
      scale="xs"
      px="2"
      py="0.5"
      className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
      rounded="md"
      {...props}
    />
  );
}

function DestructiveText(props: TextProps) {
  return (
    <Text
      scale="xs"
      px="2"
      py="0.5"
      tone="dangerSoft"
      className="bg-red-100 dark:bg-red-900"
      rounded="md"
      {...props}
    />
  );
}

function McpToolsItemShowMoreButton(props: ButtonProps) {
  return (
    <Button
      variant="linkHover"
      edges="bottomEnd"
      scale="xs"
      position="absolute"
      focusOutline="none"
      fill="grayFaint"
      ps="1"
      underlineOnHover
      focusRingColor="blue"
      className="dark:hover:text-blue-300 dark:bg-gray-800 focus:ring-2 focus:ring-offset-1 [box-shadow:-4px_0_4px_4px_rgba(249,250,251,1)] dark:[box-shadow:-4px_0_4px_4px_rgba(31,41,55,1)]"
      {...props}
    />
  );
}

function McpToolsItemShowLessButton(props: ButtonProps) {
  return (
    <Button
      variant="linkHover"
      scale="xs"
      focusOutline="none"
      underlineOnHover
      focusRingColor="blue"
      className="dark:hover:text-blue-300 mt-1 focus:ring-2 focus:ring-offset-1"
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
