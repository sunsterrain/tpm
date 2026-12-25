import { Column } from "../../components/ui/Column.jsx";

import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { AdminLimitsAssignedLimitItem } from "../AdminLimitsAssignedLimitItem.jsx";
import { LIMIT_BY } from "../../providers/UsageLimitUtilities.jsx";
import { AgentsWidgetDirectUrlLink } from "../AgentsWidgetDirectUrlLink.jsx";
import { AgentsEditorVisibilitySelect } from "./AgentsEditorVisibilitySelect.jsx";

import { FormGroupCaption } from "../../components/text/FormGroupCaption.jsx";
import { VisibilityLoadingText } from "./AgentEditorVisibilitySectionElements.jsx";
export function AgentEditorVisibilitySection({
  _,
  renderSpan,
  agentEditorRenderers,
  character,
  agentEditorStateFlag,
  isLoadingLimits,
  instanceBaseURL,
  isOrgAdmin,
  isUpdating,
  limits,
  orgUserGroups,
  setIsLoadingLimits,
  setLimits,
  setIsExcludedForUserTags,
  setIsLimitedToTags,
  setTags,
  showUsageLimits,
  showUserTags,
  isExcludedForUserTags,
  isLimitedToTags,
  tags,
}) {
  return (
    <Column gap="1">
      <FormGroupCaption>
        <Trans id="7FaY4u" /* Usage */ />
      </FormGroupCaption>
      {showUserTags
        ? agentEditorRenderers({
            sectionCode: "visibility",
            title: _({
              id: "2q_Q7x" /* Visibility */,
            }),
            dataElementId: "ai-characters-visibility",
            indicator: () =>
              renderSpan(
                isLimitedToTags
                  ? isExcludedForUserTags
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
                setIsExcludedForUserTags={setIsExcludedForUserTags}
                setIsLimitedToTags={setIsLimitedToTags}
                setTags={setTags}
                isExcludedForUserTags={isExcludedForUserTags}
                isLimitedToTags={isLimitedToTags}
                tags={tags}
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
                {isLoadingLimits ? (
                  <VisibilityLoadingText>
                    <LoadingSpinner className="h-4 w-4" />
                  </VisibilityLoadingText>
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
                  setIsLoadingLimits(true);
                }}
                onLimitsFetched={(event) => {
                  setIsLoadingLimits(false);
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
