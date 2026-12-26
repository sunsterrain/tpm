import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Trans } from "@lingui/react";
import { LINK_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { InlineLink } from "../../shared/ui/InlineLink.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.jsx";
import {
  requestDynamicContext,
  MAX_DYNAMIC_CONTEXT_ENDPOINTS,
} from "../plugins/dynamicContextEndpoints.js";
import { v4 as uuidv4 } from "uuid";
import { EndpointList } from "./EndpointList.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Button } from "../../shared/ui/Button.jsx";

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
}) {
  const chatRuntimeContext = useChatRuntimeContext();
  const testDynamicContextEndpoint = async ({ endpoint, variables }) => {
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
        <MutedText>
          <Trans
            id="k2RpBx" /* Create dynamic context with variables or retrieve from an API and inject into the system p... */
          />{" "}
          <InlineLink
            data-element-id="dynamic-context-docs-link"
            target="_blank"
            rel="noreferrer"
            href={
              chatRuntimeContext?.serverHostConfig?.links?.docsDynamicContext ||
              "/guides/dynamic-context"
            }
          >
            <Trans id="cer5ho" /* (Learn more) */ />
          </InlineLink>
        </MutedText>
      )}
      <Stack space="4">
        {dynamicContextEndpoints.map((dynamicContextEndpoint) => (
          <EndpointList
            endpoint={dynamicContextEndpoint}
            onDelete={() => {
              setDynamicContextEndpoints((previousDynamicContextEndpoints) =>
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
              setDynamicContextEndpoints((previousDynamicContextEndpoints) =>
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
                setDynamicContextEndpoints((previousDynamicContextEndpoints) => [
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
              layout="inlineRow"
              gap="1.5"
              className={joinClassNames(LINK_BUTTON_CLASS)}
              disabled={disabled}
            >
              <Trans id="LksjCS" /* Add context */ />
            </Button>
          ) : (
            <MutedText>
              <Trans
                id="hzwvwf" /* You have reached the maximum number of dynamic context endpoints. */
              />
            </MutedText>
          )}
        </div>
      </Stack>
    </div>
  );
}
