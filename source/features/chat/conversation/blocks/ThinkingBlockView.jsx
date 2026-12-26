import { Box } from "../../../../shared/ui/Box.jsx";
import { ChevronDownIcon } from "../../../../shared/icons/ChevronDownIcon.jsx";
import { useRef, useState } from "react";
import { getMessageText } from "../messageText.ts";
import { Trans } from "@lingui/react";
import { Text } from "../../../../shared/ui/Text.jsx";
import { ThinkingSummary } from "../../ui/ThinkingSummary.jsx";
import {
  ThinkingBlockCollapseButton,
  ThinkingSideLine,
  ThinkingText,
} from "./ThinkingBlockViewElements.jsx";

export function ThinkingBlockView({ durationSeconds, content, renderTextContent }) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsRef = useRef(null);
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
