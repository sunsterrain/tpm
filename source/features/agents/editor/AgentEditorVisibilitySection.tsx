import type { AssignedLimit } from "../../../shared/types";
import { Column } from "../../../shared/ui/Column.tsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { AssignedLimits } from "../AssignedLimits.tsx";
import { LIMIT_BY } from "../../account/UsageLimitUtilities.ts";
import { AgentEmbedOptions } from "../AgentEmbedOptions.tsx";
import { AgentVisibilityFields } from "./AgentVisibilityFields.tsx";
import { FormGroupCaption } from "../ui/FormGroupCaption.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { Agent, Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

function VisibilityLoadingText(props: TextProps) {
  return (
    <Text
      tone="grayMuted"
      layout="inlineRow"
      ms="1"
      className="group-open:hidden sm:ms-2"
      {...props}
    />
  );
}

interface AgentEditorVisibilitySectionProps {
  _: Translate;
  renderBadgeLabel: (label: string | number) => any;
  agentEditorRenderers: (value: any) => any;
  character: Agent;
  isGeneratingFields: boolean;
  isLoadingLimits: boolean;
  instanceBaseURL: string;
  isOrgAdmin: boolean;
  isUpdating: boolean;
  limits: AssignedLimit[];
  orgUserGroups: any[];
  setIsLoadingLimits: Dispatch<SetStateAction<boolean>>;
  setLimits: (
    fetchedLimits:
      | ((previousLimits: AssignedLimit[]) => any[])
      | ((previousLimits: AssignedLimit[]) => any)
      | ((previousLimits: AssignedLimit[]) => any[]),
  ) => void;
  setIsExcludedForUserTags: Dispatch<SetStateAction<boolean>>;
  setIsLimitedToTags: Dispatch<SetStateAction<boolean>>;
  setTags: (next: any) => void;
  showUsageLimits: boolean;
  showUserTags: boolean;
  isExcludedForUserTags: boolean;
  isLimitedToTags: boolean;
  tags: { id: string }[];
}

export function AgentEditorVisibilitySection({
  _,
  renderBadgeLabel,
  agentEditorRenderers,
  character,
  isGeneratingFields,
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
}: AgentEditorVisibilitySectionProps) {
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
              renderBadgeLabel(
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
              <AgentVisibilityFields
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
                {limits?.length > 0 ? renderBadgeLabel(limits.length) : null}
              </>
            ),
            children: (
              <AssignedLimits
                limits={limits}
                setLimits={setLimits}
                orgUserGroups={orgUserGroups}
                entity={LIMIT_BY.CHARACTER}
                entityID={character?.id}
                isNewEntity={!character}
                disabled={isGeneratingFields || isUpdating}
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
              <AgentEmbedOptions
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
