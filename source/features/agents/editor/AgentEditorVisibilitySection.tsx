import type { AssignedLimit, Agent, Translate } from "../../../shared/types";

import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { AssignedLimits } from "../AssignedLimits.tsx";
import { LIMIT_BY } from "../../account/UsageLimitUtilities.ts";
import { AgentEmbedOptions } from "../AgentEmbedOptions.tsx";
import { AgentVisibilityFields } from "./AgentVisibilityFields.tsx";
import { FormGroupCaption } from "../ui/FormGroupCaption.tsx";

import type { Dispatch, SetStateAction } from "react";

interface AgentEditorVisibilitySectionProps {
  translate: Translate;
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
  translate,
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
    <div className="flex flex-col gap-1">
      <FormGroupCaption>
        <Trans id="Usage" />
      </FormGroupCaption>
      {showUserTags
        ? agentEditorRenderers({
            sectionCode: "visibility",
            title: translate("Visibility"),
            dataElementId: "ai-characters-visibility",
            indicator: () =>
              renderBadgeLabel(
                isLimitedToTags
                  ? isExcludedForUserTags
                    ? translate("Except users from specific groups")
                    : translate("Only users in specific groups")
                  : translate("All users"),
              ),
            children: (
              <AgentVisibilityFields
                translate={translate}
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
            title: translate("Usage limits"),
            dataElementId: "ai-characters-usage-limits",
            indicator: () => (
              <>
                {isLoadingLimits ? (
                  <span className="text-gray-500 dark:text-gray-400 inline-flex items-center ms-1 group-open:hidden sm:ms-2">
                    <LoadingSpinner className="h-4 w-4" />
                  </span>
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
            title: translate("Chat with this AI agent"),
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
    </div>
  );
}
