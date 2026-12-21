import "../Agents.jsx";
import {
  LinkIcon,
  CodeBracketsIcon,
} from "../agents/DynamicContextEndpointEditor.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Button } from "../components/ui/Button.jsx";
export function AgentsWidgetDirectUrlLinkView({
  character,
  instanceBaseURL,
  isOrgAdmin,
}) {
  let { _: _ } = useLingui(),
    text = `curl --location '${instanceBaseURL}/api/v2/agents/${character.id}/chat' 
  --header 'Content-Type: application/json'
  --header 'X-API-KEY: your-typingmind-api-key'
  --data '{
    "messages": [
      {
        "role": "user",
        "content": "hello"
      }
    ]
  }'`,
    [text2, setText2] = React.useState("idle"),
    callback = async (value) => {
      try {
        await navigator.clipboard.writeText(value);
        setText2("copied");
        setTimeout(() => {
          setText2("idle");
        }, 500);
      } catch (error) {
        setText2("failed");
      }
    },
    options = {
      idle: _({
        id: "NmPNJJ",
      }),
      copied: _({
        id: "PiH3UR",
      }),
      failed: _({
        id: "AEGM8s",
      }),
    };
  return (
    <div className="flex flex-col gap-6 pt-2">
      <Stack layout="column" gap="1">
        <Text as="p" weight="semibold" layout="row" gap="2">
          <LinkIcon className="h-5 w-5" />
          <Trans id="jgVkKn" />
        </Text>
        <a
          data-element-id="agents-widget-direct-url-link"
          href={instanceBaseURL + `?agent=${character.id}`}
          target="_blank"
          className="text-blue-500 cursor-pointer underline ms-7"
        >
          {instanceBaseURL + `?agent=${character.id}`}
        </a>
      </Stack>
      {isOrgAdmin ? (
        <Stack layout="column" gap="1">
          <Text as="p" weight="semibold" layout="row" gap="2">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="fr9vN2" />
          </Text>
          <div className="text-sm text-gray-600 mb-2 ms-7">
            <Trans id="f8mmPH" />{" "}
            <TextLink
              data-element-id="agents-widget-api-docs-link"
              href="/admin/integration-api-keys"
              target="_blank"
              variant="underline"
              className="text-blue-500"
            >
              <Trans id="cfRkDx" />
            </TextLink>
          </div>
          <div className="bg-gray-200 p-2 whitespace-nowrap overflow-auto ms-7">
            <pre>
              <code className="w-fit text-sm">{text}</code>
            </pre>
          </div>
          <div className="flex items-center justify-center mt-2 rounded-xl px-2 py-1 border border-gray-300 shadow-sm w-fit ms-7">
            <Button
              data-element-id="agents-widget-api-copy-button"
              weight="semibold"
              layout="row"
              gap="1"
              scale="sm"
              align="center"
              className="w-24"
              onClick={() => callback(text)}
            >
              <CodeBracketsIcon className="size-4" />
              {options[text2]}
            </Button>
          </div>
        </Stack>
      ) : null}
    </div>
  );
}
