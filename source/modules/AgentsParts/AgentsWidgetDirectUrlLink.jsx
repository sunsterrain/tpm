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
        <a
          data-element-id="agents-widget-direct-url-link"
          href={instanceBaseURL + `?agent=${character.id}`}
          target="_blank"
          className="text-blue-500 cursor-pointer underline ms-7"
        >
          {instanceBaseURL + `?agent=${character.id}`}
        </a>
      </Column>
      {isOrgAdmin ? (
        <Column gap="1">
          <Paragraph layout="row" gap="2" weight="semibold">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="fr9vN2" /* Chat via public API */ />
          </Paragraph>
          <div className="text-sm text-gray-600 mb-2 ms-7">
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
          </div>
          <div className="bg-gray-200 p-2 whitespace-nowrap overflow-auto ms-7">
            <pre>
              <code className="w-fit text-sm">{text}</code>
            </pre>
          </div>
          <CenteredRow
            mt="2"
            rounded="xl"
            px="2"
            py="1"
            bordered
            className="border-gray-300 shadow-sm"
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
              className="w-24"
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
