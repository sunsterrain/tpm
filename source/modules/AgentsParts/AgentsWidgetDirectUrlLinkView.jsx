import "../Agents.jsx";
import {
  LinkIcon,
  CodeBracketsIcon,
} from "../agents/DynamicContextEndpointEditor.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function AgentsWidgetDirectUrlLinkView({
  character,
  instanceBaseURL,
  isOrgAdmin,
}) {
  let { _: i } = useLingui(),
    a = `curl --location '${instanceBaseURL}/api/v2/agents/${character.id}/chat' 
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
    [r, d] = React.useState("idle"),
    o = async (e) => {
      try {
        await navigator.clipboard.writeText(e);
        d("copied");
        setTimeout(() => {
          d("idle");
        }, 500);
      } catch (error) {
        d("failed");
      }
    },
    c = {
      idle: i({
        id: "NmPNJJ",
      }),
      copied: i({
        id: "PiH3UR",
      }),
      failed: i({
        id: "AEGM8s",
      }),
    };
  return (
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex flex-col gap-1">
        <p className="flex items-center gap-2 font-semibold">
          <LinkIcon className="h-5 w-5" />
          <Trans id="jgVkKn" />
        </p>
        <a
          data-element-id="agents-widget-direct-url-link"
          href={instanceBaseURL + `?agent=${character.id}`}
          target="_blank"
          className="text-blue-500 cursor-pointer underline ms-7"
        >
          {instanceBaseURL + `?agent=${character.id}`}
        </a>
      </div>
      {isOrgAdmin ? (
        <div className="flex flex-col gap-1">
          <p className="flex items-center gap-2 font-semibold">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="fr9vN2" />
          </p>
          <div className="text-sm text-gray-600 mb-2 ms-7">
            <Trans id="f8mmPH" />{" "}
            <a
              data-element-id="agents-widget-api-docs-link"
              href="/admin/integration-api-keys"
              target="_blank"
              className="text-blue-500 underline"
            >
              <Trans id="cfRkDx" />
            </a>
          </div>
          <div className="bg-gray-200 p-2 whitespace-nowrap overflow-auto ms-7">
            <pre>
              <code className="w-fit text-sm">{a}</code>
            </pre>
          </div>
          <div className="flex items-center justify-center mt-2 rounded-xl px-2 py-1 border border-gray-300 shadow-sm w-fit ms-7">
            <button
              data-element-id="agents-widget-api-copy-button"
              className="text-sm text-center font-semibold w-24 items-center gap-1 flex"
              onClick={() => o(a)}
            >
              <CodeBracketsIcon className="size-4" />
              {c[r]}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
