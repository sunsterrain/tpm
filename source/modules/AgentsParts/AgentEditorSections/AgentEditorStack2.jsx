import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { AdminLimitsAssignedLimitItemView } from "../AdminLimitsAssignedLimitItemView.jsx";
import { LIMIT_BY } from "../../providers/UsageLimitUtilities.jsx";
import { AgentsWidgetDirectUrlLinkView } from "../AgentsWidgetDirectUrlLinkView.jsx";
import { AgentsEditorVisibilitySelect } from "./AgentsEditorVisibilitySelect.jsx";
export function AgentEditorStack2({
  _,
  callback11,
  callback12,
  character,
  flag,
  flag4,
  instanceBaseURL,
  isOrgAdmin,
  isUpdating,
  limits,
  orgUserGroups,
  setFlag4,
  setLimits,
  setState10,
  setState8,
  setState9,
  showUsageLimits,
  showUserTags,
  state10,
  state8,
  state9,
}) {
  return (
    <Stack layout="column" gap="1">
      <Text
        as="p"
        px="2"
        scale="sm"
        className="cursor-default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="7FaY4u" />
      </Text>
      {showUserTags
        ? callback12({
            sectionCode: "visibility",
            title: _({
              id: "2q_Q7x",
            }),
            dataElementId: "ai-characters-visibility",
            indicator: () =>
              callback11(
                state8
                  ? state10
                    ? _({
                        id: "6q8gY6",
                      })
                    : _({
                        id: "ci8hdq",
                      })
                  : _({
                      id: "UBpkWM",
                    }),
              ),
            children: (
              <AgentsEditorVisibilitySelect
                _={_}
                orgUserGroups={orgUserGroups}
                setState10={setState10}
                setState8={setState8}
                setState9={setState9}
                state10={state10}
                state8={state8}
                state9={state9}
              />
            ),
          })
        : null}
      {showUsageLimits
        ? callback12({
            sectionCode: "usage-limits",
            title: _({
              id: "uFPO5Q",
            }),
            dataElementId: "ai-characters-usage-limits",
            indicator: () => (
              <ReactJsxRuntime.Fragment>
                {flag4 ? (
                  <span className="group-open:hidden ms-1 sm:ms-2 inline-flex items-center text-gray-500 dark:text-gray-400">
                    <LoadingSpinner className="h-4 w-4" />
                  </span>
                ) : null}
                {limits?.length > 0 ? callback11(limits.length) : null}
              </ReactJsxRuntime.Fragment>
            ),
            children: (
              <AdminLimitsAssignedLimitItemView
                limits={limits}
                setLimits={setLimits}
                orgUserGroups={orgUserGroups}
                entity={LIMIT_BY.CHARACTER}
                entityID={character?.id}
                isNewEntity={!character}
                disabled={flag || isUpdating}
                onLimitsFetching={() => {
                  setFlag4(true);
                }}
                onLimitsFetched={(event) => {
                  setFlag4(false);
                  event && character && (character.appliedLimits = event);
                }}
              />
            ),
          })
        : null}
      {character?.id && instanceBaseURL
        ? callback12({
            sectionCode: "chat-with-agent",
            title: _({
              id: "c4de2N",
            }),
            dataElementId: "ai-characters-open-chat-with-this-ai-agent",
            children: (
              <AgentsWidgetDirectUrlLinkView
                isOrgAdmin={isOrgAdmin}
                character={character}
                instanceBaseURL={instanceBaseURL}
              />
            ),
          })
        : null}
    </Stack>
  );
}
