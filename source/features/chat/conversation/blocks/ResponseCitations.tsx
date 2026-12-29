import { Box } from "../../../../shared/ui/Box.tsx";
import { Text } from "../../../../shared/ui/Text.tsx";
import { useState } from "react";
import { IsHttpUrl } from "../../../../shared/utils/IsHttpUrl.ts";
import { Trans } from "@lingui/react";
import { Row } from "../../../../shared/ui/Row.tsx";
import { Anchor } from "../../../../shared/ui/Anchor.tsx";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { SummaryLine } from "../../../../shared/ui/SummaryLine.tsx";
import type { StackProps } from "../../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../../shared/ui/Text.tsx";

function ResponseCitationsToggle(props: TextProps) {
  return (
    <SummaryLine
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
      {...props}
    />
  );
}

function ResponseCitationsList(props: StackProps) {
  return <Stack mt="1" ps="4" sideLine="startThick" pt="2" space="1" {...props} />;
}

function ResponseCitationsLink(props: TextProps) {
  return (
    <Anchor tone="body" scale="sm" underlineOnHover className="hover:!text-blue-500" {...props} />
  );
}

export function ResponseCitations({ citations }: { citations: any[] }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Box as="details" open={isOpen} tone="strong" textSize="sm" mb="1">
      <ResponseCitationsToggle
        data-element-id="response-citations-toggle-button"
        onClick={(event) => {
          event.preventDefault();
          setIsOpen((previousIsOpen) => !previousIsOpen);
        }}
      >
        <span>
          <Trans id="u7yVRn" /* Sources: */ />
        </span>
        <Text transition="transform" rotate={isOpen ? "0" : "-90"} className="transform">
          ▼
        </Text>
      </ResponseCitationsToggle>
      <ResponseCitationsList data-element-id="response-citations-list">
        {citations.map((citation, index) => (
          <Row spaceX="2" key={index}>
            <Text as="div" tone="grayLabel">
              {index + 1}:
            </Text>
            <ResponseCitationsLink
              data-element-id="response-citations-link"
              data-element-key={citation.url}
              href={IsHttpUrl(citation.url) ? citation.url : undefined}
              target="_blank"
              rel="noopener noreferrer"
            >
              {citation.title}
            </ResponseCitationsLink>
          </Row>
        ))}
      </ResponseCitationsList>
    </Box>
  );
}
