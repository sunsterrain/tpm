import { Box } from "../../../../shared/ui/Box.tsx";
import { ChevronDownIcon } from "../../../../shared/icons/ChevronDownIcon.tsx";
import { useRef, useState } from "react";
import { getMessageText } from "../messageText.ts";
import { Trans } from "@lingui/react";
import { Text } from "../../../../shared/ui/Text.tsx";
import { ThinkingSummary } from "../../ui/ThinkingSummary.tsx";
import {
  ThinkingBlockCollapseButton,
  ThinkingSideLine,
  ThinkingText,
} from "./ThinkingBlockViewElements.tsx";
import type { Key, ReactNode } from "react";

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
