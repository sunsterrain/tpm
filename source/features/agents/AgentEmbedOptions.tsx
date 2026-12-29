import { LinkChainIcon, CodeBracketsIcon } from "../../shared/icons/libraryIcons.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Column } from "../../shared/ui/Column.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { CodeText } from "../../shared/ui/CodeText.tsx";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { Agent } from "../../shared/types";

function AgentEmbedOptionsFrame(props: TextProps) {
  return <Anchor tone="accentLight" ms="7" cursor="pointer" underline {...props} />;
}

function ApiKeyPlaceholderNote(props: StackProps) {
  return <Box textSize="sm" mb="2" ms="7" className="text-gray-600" {...props} />;
}

function WidgetCodeBox(props: StackProps) {
  return <Box padding="2" overflow="auto" ms="7" nowrap className="bg-gray-200" {...props} />;
}

function WidgetUrlRow(props: StackProps) {
  return (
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
      {...props}
    />
  );
}

function AgentsWidgetApiCopyButton(props: ButtonProps) {
  return (
    <Button weight="semibold" layout="row" gap="1" scale="sm" align="center" w="24" {...props} />
  );
}

interface AgentEmbedOptionsProps {
  character: Agent;
  instanceBaseURL: string;
  isOrgAdmin: boolean;
}

export function AgentEmbedOptions({
  character,
  instanceBaseURL,
  isOrgAdmin,
}: AgentEmbedOptionsProps) {
  const { _ } = useLingui();
  const curlExample = `curl --location '${instanceBaseURL}/api/v2/agents/${character.id}/chat' 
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
  const handleWriteText = async (url: string) => {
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
  const statusLabels: Record<string, any> = {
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
          <LinkChainIcon className="h-5 w-5" />
          <Trans id="jgVkKn" /* Chat via a direct URL */ />
        </Paragraph>
        <AgentEmbedOptionsFrame
          data-element-id="agents-widget-direct-url-link"
          href={instanceBaseURL + `?agent=${character.id}`}
          target="_blank"
        >
          {instanceBaseURL + `?agent=${character.id}`}
        </AgentEmbedOptionsFrame>
      </Column>
      {isOrgAdmin ? (
        <Column gap="1">
          <Paragraph layout="row" gap="2" weight="semibold">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="fr9vN2" /* Chat via public API */ />
          </Paragraph>
          <ApiKeyPlaceholderNote>
            <Trans id="f8mmPH" /* Note: Replace X-API-KEY with your actual API key. */ />{" "}
            <TextLink
              data-element-id="agents-widget-api-docs-link"
              href="/admin/integration-api-keys"
              target="_blank"
              className="text-blue-500"
              variant="underline"
            >
              <Trans id="cfRkDx" /* View API documentation */ />
            </TextLink>
          </ApiKeyPlaceholderNote>
          <WidgetCodeBox>
            <pre>
              <CodeText scale="sm" w="fit">
                {curlExample}
              </CodeText>
            </pre>
          </WidgetCodeBox>
          <WidgetUrlRow>
            <AgentsWidgetApiCopyButton
              data-element-id="agents-widget-api-copy-button"
              onClick={() => handleWriteText(curlExample)}
            >
              <CodeBracketsIcon className="size-4" />
              {statusLabels[copyStatus]}
            </AgentsWidgetApiCopyButton>
          </WidgetUrlRow>
        </Column>
      ) : null}
    </Column>
  );
}
