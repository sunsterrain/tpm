import "../Agents.jsx";
import {
  LinkIcon,
  CodeBracketsIcon,
} from "../agents/DynamicContextEndpointEditor.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
import { CodeText } from "../components/ui/CodeText.jsx";
export function AgentsWidgetDirectUrlLink({
  character,
  instanceBaseURL,
  isOrgAdmin,
}) {
  const { _ } = useLingui();
  const text = `curl --location '${instanceBaseURL}/api/v2/agents/${character.id}/chat' 
  --header 'Content-Type: application/json'
  --header 'X-API-KEY: your-typingmind-api-key'
  --data '{
    "messages": [
      {
        "role": "user",
        "content": "hello"
      }
    ]
  }'`;
  const [copyStatus, setCopyStatus] = useState("idle");
  const handleWriteText = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("copied");
      setTimeout(() => {
        setCopyStatus("idle");
      }, 500);
    } catch (error) {
      setCopyStatus("failed");
    }
  };
  const options = {
    idle: _({
      id: "NmPNJJ" /* Copy code */,
    }),
    copied: _({
      id: "PiH3UR" /* Copied! */,
    }),
    failed: _({
      id: "AEGM8s" /* Failed to copy */,
    }),
  };
  return (
    <Column gap="6" pt="2">
      <Column gap="1">
        <Paragraph layout="row" gap="2" weight="semibold">
          <LinkIcon className="h-5 w-5" />
          <Trans id="jgVkKn" /* Chat via a direct URL */ />
        </Paragraph>
        <Anchor
          data-element-id="agents-widget-direct-url-link"
          href={instanceBaseURL + `?agent=${character.id}`}
          target="_blank"
          tone="accentLight"
          ms="7"
          cursor="pointer"
          underline
        >
          {instanceBaseURL + `?agent=${character.id}`}
        </Anchor>
      </Column>
      {isOrgAdmin ? (
        <Column gap="1">
          <Paragraph layout="row" gap="2" weight="semibold">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="fr9vN2" /* Chat via public API */ />
          </Paragraph>
          <Box textSize="sm" mb="2" ms="7" className="text-gray-600">
            <Trans
              id="f8mmPH" /* Note: Replace X-API-KEY with your actual API key. */
            />{" "}
            <TextLink
              data-element-id="agents-widget-api-docs-link"
              href="/admin/integration-api-keys"
              target="_blank"
              className="text-blue-500"
              variant="underline"
            >
              <Trans id="cfRkDx" /* View API documentation */ />
            </TextLink>
          </Box>
          <Box
            padding="2"
            overflow="auto"
            ms="7"
            nowrap
            className="bg-gray-200"
          >
            <pre>
              <CodeText scale="sm" w="fit">
                {text}
              </CodeText>
            </pre>
          </Box>
          <CenteredRow
            mt="2"
            rounded="xl"
            px="2"
            py="1"
            bordered
            line="medium"
            shadow="sm"
            fitWidth
            extraClassName="ms-7"
          >
            <Button
              data-element-id="agents-widget-api-copy-button"
              weight="semibold"
              layout="row"
              gap="1"
              scale="sm"
              align="center"
              w="24"
              onClick={() => handleWriteText(text)}
            >
              <CodeBracketsIcon className="size-4" />
              {options[copyStatus]}
            </Button>
          </CenteredRow>
        </Column>
      ) : null}
    </Column>
  );
}
