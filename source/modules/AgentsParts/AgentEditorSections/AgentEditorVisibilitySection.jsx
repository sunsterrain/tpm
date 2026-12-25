import { Column } from "../../components/ui/Column.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { AdminLimitsAssignedLimitItem } from "../AdminLimitsAssignedLimitItem.jsx";
import { LIMIT_BY } from "../../providers/UsageLimitUtilities.jsx";
import { AgentsWidgetDirectUrlLink } from "../AgentsWidgetDirectUrlLink.jsx";
import { AgentsEditorVisibilitySelect } from "./AgentsEditorVisibilitySelect.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function AgentEditorVisibilitySection({
  _,
  renderSpan,
  agentEditorRenderers,
  character,
  agentEditorStateFlag,
  agentEditorStateFlag2,
  instanceBaseURL,
  isOrgAdmin,
  isUpdating,
  limits,
  orgUserGroups,
  setFlag4: setFlag,
  setLimits,
  setState10: setState,
  setState8,
  setState9,
  showUsageLimits,
  showUserTags,
  agentEditorState,
  agentEditorState2,
  agentEditorState3,
}) {
  return (
    <Column gap="1">
      <Paragraph
        px="2"
        scale="sm"
        cursor="default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="7FaY4u" /* Usage */ />
      </Paragraph>
      {showUserTags
        ? agentEditorRenderers({
            sectionCode: "visibility",
            title: _({
              id: "2q_Q7x" /* Visibility */,
            }),
            dataElementId: "ai-characters-visibility",
            indicator: () =>
              renderSpan(
                agentEditorState2
                  ? agentEditorState
                    ? _({
                        id: "6q8gY6" /* Except users from specific groups */,
                      })
                    : _({
                        id: "ci8hdq" /* Only users in specific groups */,
                      })
                  : _({
                      id: "UBpkWM" /* All users */,
                    }),
              ),
            children: (
              <AgentsEditorVisibilitySelect
                _={_}
                orgUserGroups={orgUserGroups}
                setState10={setState}
                setState8={setState8}
                setState9={setState9}
                agentEditorState={agentEditorState}
                agentEditorState2={agentEditorState2}
                tags={agentEditorState3}
              />
            ),
          })
        : null}
      {showUsageLimits
        ? agentEditorRenderers({
            sectionCode: "usage-limits",
            title: _({
              id: "uFPO5Q" /* Usage limits */,
            }),
            dataElementId: "ai-characters-usage-limits",
            indicator: () => (
              <>
                {agentEditorStateFlag2 ? (
                  <Text
                    tone="grayMuted"
                    layout="inlineRow"
                    ms="1"
                    className="group-open:hidden sm:ms-2"
                  >
                    <LoadingSpinner className="h-4 w-4" />
                  </Text>
                ) : null}
                {limits?.length > 0 ? renderSpan(limits.length) : null}
              </>
            ),
            children: (
              <AdminLimitsAssignedLimitItem
                limits={limits}
                setLimits={setLimits}
                orgUserGroups={orgUserGroups}
                entity={LIMIT_BY.CHARACTER}
                entityID={character?.id}
                isNewEntity={!character}
                disabled={agentEditorStateFlag || isUpdating}
                onLimitsFetching={() => {
                  setFlag(true);
                }}
                onLimitsFetched={(event) => {
                  setFlag(false);
                  if (event && character) {
                    character.appliedLimits = event;
                  }
                }}
              />
            ),
          })
        : null}
      {character?.id && instanceBaseURL
        ? agentEditorRenderers({
            sectionCode: "chat-with-agent",
            title: _({
              id: "c4de2N" /* Chat with this AI agent */,
            }),
            dataElementId: "ai-characters-open-chat-with-this-ai-agent",
            children: (
              <AgentsWidgetDirectUrlLink
                isOrgAdmin={isOrgAdmin}
                character={character}
                instanceBaseURL={instanceBaseURL}
              />
            ),
          })
        : null}
    </Column>
  );
}
