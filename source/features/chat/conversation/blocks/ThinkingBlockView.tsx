import { Box } from "../../../../shared/ui/Box.tsx";
import { ChevronDownIcon } from "../../../../shared/icons/ChevronDownIcon.tsx";
import { useRef, useState } from "react";
import { getMessageText } from "../messageText.ts";
import { Trans } from "@lingui/react";
import { Text } from "../../../../shared/ui/Text.tsx";
import { ThinkingSummary } from "../../ui/ThinkingSummary.tsx";
import { Button } from "../../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../../shared/ui/Button.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../../shared/ui/Text.tsx";
import type { Key, ReactNode } from "react";

function ThinkingText(props: StackProps) {
  return <Box tone="body" position="relative" ps="4" italic sideLine="startThick" {...props} />;
}

function ThinkingBlockCollapseButton(props: ButtonProps) {
  return (
    <Button
      cursor="pointer"
      position="absolute"
      edges="row"
      className="group/thinking-border -start-2.5 w-4"
      {...props}
    />
  );
}

function ThinkingSideLine(props: TextProps) {
  return (
    <Text
      position="absolute"
      edges="row"
      transition="colors"
      className="start-2 w-0.5 group-hover/thinking-border:bg-gray-400 dark:group-hover/thinking-border:bg-gray-500"
      {...props}
    />
  );
}

interface ThinkingBlockViewProps {
  durationSeconds: number;
  content: string;
  renderTextContent: (
    blockText: string,
    blockKey?: string | number | bigint | symbol | Key | undefined,
  ) => ReactNode;
}

export function ThinkingBlockView({
  durationSeconds,
  content,
  renderTextContent,
}: ThinkingBlockViewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsRef = useRef<HTMLElement | null>(null);
  return (
    <Box
      as="details"
      ref={detailsRef}
      open={isOpen}
      data-element-id="thinking-block"
      tone="strong"
      mb="4"
      className="scroll-mt-32"
    >
      <ThinkingSummary
        data-element-id="thinking-block-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
        scale="sm"
      >
        <Text underlineOnHover layout="rowStart" gap="2">
          {durationSeconds ? (
            <span>
              <Trans
                id="p-qZe4"
                /* Thought for {durationSeconds} seconds */ values={{
                  durationSeconds,
                }}
              />
            </span>
          ) : (
            <span>
              <Trans id="cDuld0" /* Thought for a while */ />
            </span>
          )}
        </Text>
        <Text transition="transform" rotate={isOpen ? "0" : "-90"} className="transform">
          <ChevronDownIcon size="4" />
        </Text>
      </ThinkingSummary>
      <ThinkingText>
        <ThinkingBlockCollapseButton
          data-element-id="thinking-block-collapse-button"
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => {
            setIsOpen(false);
            requestAnimationFrame(() => {
              detailsRef.current?.scrollIntoView({
                block: "nearest",
              });
            });
          }}
        >
          <ThinkingSideLine />
        </ThinkingBlockCollapseButton>
        {renderTextContent(getMessageText(content))}
      </ThinkingText>
    </Box>
  );
}
