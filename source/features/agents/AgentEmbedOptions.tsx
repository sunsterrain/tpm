import { type ComponentProps, useState } from "react";
import { LinkChainIcon, CodeBracketsIcon } from "../../shared/icons/libraryIcons.ts";
import { useLingui, Trans } from "@lingui/react";

import { Button } from "../../shared/ui/Button.tsx";

import type { Agent } from "../../shared/types";

function WidgetUrlRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center mt-2 rounded-xl px-2 py-1 border border-gray-300 shadow-sm w-fit ms-7"
      {...props}
    />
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
  const { _: translate } = useLingui();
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
    idle: translate("Copy code"),
    copied: translate("Copied!"),
    failed: translate("Failed to copy"),
  };
  return (
    <div className="flex flex-col gap-6 pt-2">
      <div className="flex flex-col gap-1">
        <p className="flex items-center gap-2 font-semibold">
          <LinkChainIcon className="h-5 w-5" />
          <Trans id="Chat via a direct URL" />
        </p>
        <a
          className="text-blue-500 ms-7 cursor-pointer underline"
          data-element-id="agents-widget-direct-url-link"
          href={instanceBaseURL + `?agent=${character.id}`}
          target="_blank"
        >
          {instanceBaseURL + `?agent=${character.id}`}
        </a>
      </div>
      {isOrgAdmin ? (
        <div className="flex flex-col gap-1">
          <p className="flex items-center gap-2 font-semibold">
            <CodeBracketsIcon className="h-5 w-5" />
            <Trans id="Chat via public API" />
          </p>
          <div className="text-sm mb-2 ms-7 text-gray-600">
            <Trans id="Note: Replace X-API-KEY with your actual API key." />{" "}
            <a
              data-element-id="agents-widget-api-docs-link"
              href="/admin/integration-api-keys"
              target="_blank"
              className="text-blue-500 underline"
            >
              <Trans id="View API documentation" />
            </a>
          </div>
          <div className="p-2 overflow-auto ms-7 whitespace-nowrap bg-gray-200">
            <pre>
              <code className="text-sm w-fit">{curlExample}</code>
            </pre>
          </div>
          <WidgetUrlRow>
            <Button
              className="font-semibold flex items-center gap-1 text-sm text-center w-24"
              data-element-id="agents-widget-api-copy-button"
              onClick={() => handleWriteText(curlExample)}
            >
              <CodeBracketsIcon className="size-4" />
              {statusLabels[copyStatus]}
            </Button>
          </WidgetUrlRow>
        </div>
      ) : null}
    </div>
  );
}
