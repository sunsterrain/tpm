import type { AssignedLimit, Agent, Translate } from "../../../shared/types";

import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { AssignedLimits } from "../AssignedLimits.tsx";
import { LIMIT_BY } from "../../account/UsageLimitUtilities.ts";
import { AgentEmbedOptions } from "../AgentEmbedOptions.tsx";
import { AgentVisibilityFields } from "./AgentVisibilityFields.tsx";
import { FormGroupCaption } from "../ui/FormGroupCaption.tsx";

import type { Dispatch, SetStateAction } from "react";
import { EditorBadgeLabel } from "../ui/EditorBadgeLabel.tsx";
import { AgentEditorSection } from "./AgentEditorSection.tsx";

interface AgentEditorVisibilitySectionProps {
  translate: Translate;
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
      {showUserTags ? (
        <AgentEditorSection
          sectionCode="visibility"
          title={translate("Visibility")}
          indicator={
            <EditorBadgeLabel>
              {isLimitedToTags
                ? isExcludedForUserTags
                  ? translate("Except users from specific groups")
                  : translate("Only users in specific groups")
                : translate("All users")}
            </EditorBadgeLabel>
          }
        >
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
        </AgentEditorSection>
      ) : null}
      {showUsageLimits ? (
        <AgentEditorSection
          sectionCode="usage-limits"
          title={translate("Usage limits")}
          indicator={
            <>
              {isLoadingLimits ? (
                <span className="text-gray-500 dark:text-gray-400 inline-flex items-center ms-1 group-open:hidden sm:ms-2">
                  <LoadingSpinner className="h-4 w-4" />
                </span>
              ) : null}
              {limits?.length > 0 ? <EditorBadgeLabel>{limits.length}</EditorBadgeLabel> : null}
            </>
          }
        >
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
        </AgentEditorSection>
      ) : null}
      {character?.id && instanceBaseURL ? (
        <AgentEditorSection
          sectionCode="chat-with-agent"
          title={translate("Chat with this AI agent")}
        >
          <AgentEmbedOptions
            isOrgAdmin={isOrgAdmin}
            character={character}
            instanceBaseURL={instanceBaseURL}
          />
        </AgentEditorSection>
      ) : null}
    </div>
  );
}
