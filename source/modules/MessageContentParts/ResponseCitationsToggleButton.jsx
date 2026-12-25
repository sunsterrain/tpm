import { useState } from "react";
import "../MessageContent.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { GrayBodyBlock } from "../components/common/GrayBodyBlock.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { SummaryLine } from "../components/ui/SummaryLine.jsx";
export function ResponseCitationsToggleButton({ citations }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <details
      open={isOpen}
      className="text-slate-900 dark:text-white mb-1 text-sm"
    >
      <SummaryLine
        data-element-id="response-citations-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
        hoverFill="glassPressed"
        layout="inlineCenter"
        line="slateDeep"
        gap="2"
        rounded="md"
        px="2"
        py="1"
        border
        transition="colors"
        cursor="pointer"
      >
        <span>
          <Trans id="u7yVRn" /* Sources: */ />
        </span>
        <span
          className={`transition-transform transform ${isOpen ? "rotate-0" : "-rotate-90"}`}
        >
          ▼
        </span>
      </SummaryLine>
      <Stack
        data-element-id="response-citations-list"
        mt="1"
        ps="4"
        sideLine="startThick"
        pt="2"
        space="1"
      >
        {citations.map((citation, index) => (
          <Row spaceX="2" key={index}>
            <GrayBodyBlock>{index + 1}:</GrayBodyBlock>
            <Anchor
              data-element-id="response-citations-link"
              data-element-key={citation.url}
              href={IsHttpUrl(citation.url) ? citation.url : undefined}
              target="_blank"
              rel="noopener noreferrer"
              tone="body"
              scale="sm"
              underlineOnHover
              className="hover:!text-blue-500"
            >
              {citation.title}
            </Anchor>
          </Row>
        ))}
      </Stack>
    </details>
  );
}
