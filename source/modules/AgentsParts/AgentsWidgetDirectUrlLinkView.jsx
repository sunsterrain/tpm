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
    callback = async (text3) => {
      try {
        await navigator.clipboard.writeText(text3);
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
    <Stack layout="column" gap="6" pt="2">
      <Stack layout="column" gap="1">
        <Text as="p" layout="row" gap="2" weight="semibold">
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
          <Text as="p" layout="row" gap="2" weight="semibold">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="fr9vN2" />
          </Text>
          <div className="text-sm text-gray-600 mb-2 ms-7">
            <Trans id="f8mmPH" />{" "}
            <TextLink
              data-element-id="agents-widget-api-docs-link"
              href="/admin/integration-api-keys"
              target="_blank"
              className="text-blue-500"
              variant="underline"
            >
              <Trans id="cfRkDx" />
            </TextLink>
          </div>
          <div className="bg-gray-200 p-2 whitespace-nowrap overflow-auto ms-7">
            <pre>
              <code className="w-fit text-sm">{text}</code>
            </pre>
          </div>
          <Stack
            layout="row"
            align="center"
            justify="center"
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
              scale="sm"
              align="center"
              weight="semibold"
              className="w-24 items-center"
              gap="1"
              extraClassName="flex"
              onClick={() => callback(text)}
            >
              <CodeBracketsIcon className="size-4" />
              {options[text2]}
            </Button>
          </Stack>
        </Stack>
      ) : null}
    </Stack>
  );
}
