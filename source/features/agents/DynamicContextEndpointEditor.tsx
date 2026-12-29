import { Trans } from "@lingui/react";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";

import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import {
  requestDynamicContext,
  MAX_DYNAMIC_CONTEXT_ENDPOINTS,
} from "../plugins/dynamicContextEndpoints.ts";
import { v4 as uuidv4 } from "uuid";
import { EndpointList } from "./EndpointList.tsx";

import { Button } from "../../shared/ui/Button.tsx";
import type { DynamicContextEndpoint } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface DynamicContextEndpointEditorProps {
  dynamicContextEndpoints: DynamicContextEndpoint[];
  setDynamicContextEndpoints?: Dispatch<SetStateAction<DynamicContextEndpoint[]>>;
  isOrgAdmin?: boolean;
  hasCharacterIDVariable?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  showTips?: boolean;
  defaultSource?: string;
  additionalVariables?: boolean;
  isUpdating?: boolean;
}

interface TestDynamicContextEndpointInput {
  endpoint?: DynamicContextEndpoint;
  variables?: { chatID: string; characterID: string; userID: string; lastUserMessage: string };
}

export function DynamicContextEndpointEditor({
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  isOrgAdmin,
  hasCharacterIDVariable = true,
  disabled = false,
  readOnly,
  showTips = true,
  defaultSource = "http",
  additionalVariables,
}: DynamicContextEndpointEditorProps) {
  const chatRuntimeContext = useChatRuntimeContext();
  const testDynamicContextEndpoint = async ({
    endpoint,
    variables,
  }: TestDynamicContextEndpointInput) => {
    const response = await fetch("/api/hosted/dynamic-context-endpoint-test", {
      method: "POST",
      body: JSON.stringify({
        endpoint,
        variables,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    const responseText = await response.text();
    if (!response.ok) throw Error(responseText);
    return responseText;
  };
  return (
    <div>
      {readOnly || !showTips ? null : (
        <div className="text-sm text-slate-600 dark:text-slate-400">
          <Trans id="Create dynamic context with variables or retrieve from an API and inject into the system prompt. This can be used to add live information to the AI or implement Retrieval-Augmented Generation (RAG) from your own data sources (e.g., vector store database)." />{" "}
          <InlineLink
            data-element-id="dynamic-context-docs-link"
            target="_blank"
            rel="noreferrer"
            href={
              chatRuntimeContext?.serverHostConfig?.links?.docsDynamicContext ||
              "/guides/dynamic-context"
            }
          >
            <Trans id="(Learn more)" />
          </InlineLink>
        </div>
      )}
      <div className="space-y-4">
        {dynamicContextEndpoints.map((dynamicContextEndpoint) => (
          <EndpointList
            endpoint={dynamicContextEndpoint}
            onDelete={() => {
              setDynamicContextEndpoints!((previousDynamicContextEndpoints) =>
                previousDynamicContextEndpoints.filter(
                  (previousDynamicContextEndpoint) =>
                    previousDynamicContextEndpoint.id !== dynamicContextEndpoint.id,
                ),
              );
            }}
            isOrgAdmin={isOrgAdmin}
            hasCharacterIDVariable={hasCharacterIDVariable}
            testFunction={isOrgAdmin ? testDynamicContextEndpoint : requestDynamicContext}
            onFieldChange={(event, fieldValue) => {
              setDynamicContextEndpoints!((previousDynamicContextEndpoints) =>
                previousDynamicContextEndpoints.map((previousDynamicContextEndpoint) =>
                  previousDynamicContextEndpoint.id === dynamicContextEndpoint.id
                    ? {
                        ...previousDynamicContextEndpoint,
                        [event]: fieldValue,
                      }
                    : previousDynamicContextEndpoint,
                ),
              );
            }}
            disabled={disabled || readOnly}
            additionalVariables={additionalVariables}
            key={dynamicContextEndpoint.id}
          />
        ))}
        <div>
          {readOnly ? null : MAX_DYNAMIC_CONTEXT_ENDPOINTS > dynamicContextEndpoints.length ? (
            <Button
              icon={<PlusIcon className="w-4 h-4" />}
              data-element-id="dynamic-context-add-endpoint-button"
              type="button"
              onClick={() => {
                setDynamicContextEndpoints!((previousDynamicContextEndpoints) => [
                  ...previousDynamicContextEndpoints,
                  {
                    id: uuidv4(),
                    name: "",
                    url: "",
                    source: defaultSource,
                    method: "GET",
                    cacheRefreshPolicy: "REFRESH_NEVER",
                    cacheDurationHours: 1,
                  },
                ]);
              }}
              className="inline-flex items-center gap-1.5"
              variant="textLink"
              disabled={disabled}
            >
              <Trans id="Add context" />
            </Button>
          ) : (
            <div className="text-sm text-slate-600 dark:text-slate-400">
              <Trans id="You have reached the maximum number of dynamic context endpoints." />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
