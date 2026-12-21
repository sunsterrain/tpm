import "../Agents.jsx";
import {
  LinkIcon,
  CodeBracketsIcon,
} from "../agents/DynamicContextEndpointEditor.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Column1 } from "../components/layout/Column.jsx";
import { AgentsWidgetDirectUrlLink } from "../components/links/AgentsWidgetDirectUrlLink.jsx";
import { AgentsWidgetApiDocsLink } from "../components/links/AgentsWidgetApiDocsLink.jsx";
import { AgentsWidgetApiCopyButton } from "../components/buttons/AgentsWidgetApiCopyButton.jsx";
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
      <Column1>
        <p className="flex items-center gap-2 font-semibold">
          <LinkIcon className="h-5 w-5" />
          <Trans id="jgVkKn" />
        </p>
        <AgentsWidgetDirectUrlLink
          href={instanceBaseURL + `?agent=${character.id}`}
          target="_blank"
        >
          {instanceBaseURL + `?agent=${character.id}`}
        </AgentsWidgetDirectUrlLink>
      </Column1>
      {isOrgAdmin ? (
        <Column1>
          <p className="flex items-center gap-2 font-semibold">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="fr9vN2" />
          </p>
          <div className="text-sm text-gray-600 mb-2 ms-7">
            <Trans id="f8mmPH" />{" "}
            <AgentsWidgetApiDocsLink
              href="/admin/integration-api-keys"
              target="_blank"
            >
              <Trans id="cfRkDx" />
            </AgentsWidgetApiDocsLink>
          </div>
          <div className="bg-gray-200 p-2 whitespace-nowrap overflow-auto ms-7">
            <pre>
              <code className="w-fit text-sm">{text}</code>
            </pre>
          </div>
          <div className="flex items-center justify-center mt-2 rounded-xl px-2 py-1 border border-gray-300 shadow-sm w-fit ms-7">
            <AgentsWidgetApiCopyButton onClick={() => callback(text)}>
              <CodeBracketsIcon className="size-4" />
              {options[text2]}
            </AgentsWidgetApiCopyButton>
          </div>
        </Column1>
      ) : null}
    </div>
  );
}
