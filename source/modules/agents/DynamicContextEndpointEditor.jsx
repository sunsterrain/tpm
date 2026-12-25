import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Trans } from "@lingui/react";
import "../ui/ConfirmationButton.jsx";
import "../icons/LoadingSpinner.jsx";
import "../ui/MountEffectHook.jsx";
import "../ui/ThemedBadge.jsx";
import "../ui/ThemedButton.jsx";
import "../ui/LabeledCheckbox.jsx";
import "../icons/ArrowRightIcon.jsx";
import "../icons/ChevronRightIcon.jsx";
import "../icons/ChevronUpIcon.jsx";
import "../icons/TrashIcon.jsx";
import "../ui/PrefixedSelect.jsx";
import "../ui/StyledTextInput.jsx";
import "../ui/StyledTextarea.jsx";
import { LINK_BUTTON_CLASS } from "../ui/AccountFormStyles.jsx";
import { InlineLink } from "../components/ui/InlineLink.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import {
  handleEndpointVariables,
  MAX_DYNAMIC_CONTEXT_ENDPOINTS,
} from "../plugins/DynamicContextManager.jsx";
import { v4 as uuidv4 } from "uuid";
import { GenIcon } from "react-icons";
const endpointMethodOptions = [
  {
    value: "GET",
    label: "GET",
  },
  {
    value: "POST",
    label: "POST",
  },
];
import { EndpointList } from "./DynamicContextEndpointEditorParts/EndpointList.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
function DynamicContextEndpointEditor({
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
    const text = await response.text();
    if (!response.ok) throw Error(text);
    return text;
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
                    previousDynamicContextEndpoint.id !==
                    dynamicContextEndpoint.id,
                ),
              );
            }}
            hasUserIDVariable={isOrgAdmin}
            hasCharacterIDVariable={hasCharacterIDVariable}
            testFunction={
              isOrgAdmin ? testDynamicContextEndpoint : handleEndpointVariables
            }
            onFieldChange={(event, fieldValue) => {
              setDynamicContextEndpoints((previousDynamicContextEndpoints) =>
                previousDynamicContextEndpoints.map(
                  (previousDynamicContextEndpoint) =>
                    previousDynamicContextEndpoint.id ===
                    dynamicContextEndpoint.id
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
          {readOnly ? null : MAX_DYNAMIC_CONTEXT_ENDPOINTS >
            dynamicContextEndpoints.length ? (
            <Button
              data-element-id="dynamic-context-add-endpoint-button"
              type="button"
              onClick={() => {
                setDynamicContextEndpoints(
                  (previousDynamicContextEndpoints) => [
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
                  ],
                );
              }}
              layout="inlineRow"
              gap="1.5"
              className={joinClassNames(LINK_BUTTON_CLASS)}
              disabled={disabled}
            >
              <PlusIcon className="w-4 h-4" />
              <span>
                <Trans id="LksjCS" /* Add context */ />
              </span>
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
function ArrowRightIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M5 12h14",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "m12 5 7 7-7 7",
        },
        child: [],
      },
    ],
  })(props);
}
function ChevronDownIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "m6 9 6 6 6-6",
        },
        child: [],
      },
    ],
  })(props);
}
function CodeBracketsIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "polyline",
        attr: {
          points: "16 18 22 12 16 6",
        },
        child: [],
      },
      {
        tag: "polyline",
        attr: {
          points: "8 6 2 12 8 18",
        },
        child: [],
      },
    ],
  })(props);
}
function JsonFileIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M14 2v4a2 2 0 0 0 2 2h4",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",
        },
        child: [],
      },
    ],
  })(props);
}
function LinkIcon(props) {
  return GenIcon({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    },
    child: [
      {
        tag: "path",
        attr: {
          d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
        },
        child: [],
      },
      {
        tag: "path",
        attr: {
          d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
        },
        child: [],
      },
    ],
  })(props);
}
export { endpointMethodOptions };
export { DynamicContextEndpointEditor };
export {
  ChevronDownIcon,
  ArrowRightIcon,
  LinkIcon,
  CodeBracketsIcon,
  JsonFileIcon,
};
