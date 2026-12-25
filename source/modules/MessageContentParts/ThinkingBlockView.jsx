import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { useRef, useState } from "react";
import "../MessageContent.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
export function ThinkingBlockView({
  durationSeconds,
  content,
  renderTextContent,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const detailsRef = useRef(null);
  return (
    <details
      ref={detailsRef}
      open={isOpen}
      data-element-id="thinking-block"
      className="text-slate-900 dark:text-white mb-4 scroll-mt-32"
    >
      <SummaryLine
        data-element-id="thinking-block-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
        layout="inlineRow"
        tone="captionGray"
        scale="sm"
        gap="1"
        italic
        cursor="pointer"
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
        <span
          className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}
        >
          <ChevronDownIcon className="w-4 h-4" />
        </span>
      </SummaryLine>
      <Box tone="body" position="relative" ps="4" italic sideLine="startThick">
        <Button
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
          cursor="pointer"
          position="absolute"
          edges="row"
          className="group/thinking-border -start-2.5 w-4"
        >
          <Text
            position="absolute"
            edges="row"
            transition="colors"
            className="start-2 w-0.5 group-hover/thinking-border:bg-gray-400 dark:group-hover/thinking-border:bg-gray-500"
          />
        </Button>
        {renderTextContent(getMessageText(content))}
      </Box>
    </details>
  );
}
