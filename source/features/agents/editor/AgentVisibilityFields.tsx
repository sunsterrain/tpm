import type { UserGroup, Translate } from "../../../shared/types";
import { Trans } from "@lingui/react";

import { PromptTagsInput } from "../PromptTagsInput.tsx";
import { nameUserGroupTags } from "../agentsPageHelpers.ts";
import { ErrorMessage } from "../../../shared/ui/ErrorMessage.tsx";

import { AssignmentSelect } from "../ui/AssignmentSelect.tsx";
import type { Dispatch, SetStateAction } from "react";

interface AgentVisibilityFieldsProps {
  translate: Translate;
  orgUserGroups: UserGroup[];
  setIsExcludedForUserTags: Dispatch<SetStateAction<boolean>>;
  setIsLimitedToTags: Dispatch<SetStateAction<boolean>>;
  setTags: (
    tags:
      | { id: string; name: string }[]
      | ((prevState: { id: string; name: string }[]) => { id: string; name: string }[])
      | (string | { name: string; id: string })[],
  ) => void;
  isExcludedForUserTags: boolean;
  isLimitedToTags: boolean;
  tags: { id: string }[];
}

export function AgentVisibilityFields({
  translate,
  orgUserGroups,
  setIsExcludedForUserTags,
  setIsLimitedToTags,
  setTags,
  isExcludedForUserTags,
  isLimitedToTags,
  tags,
}: AgentVisibilityFieldsProps) {
  return (
    <>
      <AssignmentSelect
        data-element-id="agents-editor-visibility-select"
        value={isLimitedToTags ? (isExcludedForUserTags ? "exceptTags" : "onlyTags") : "all"}
        onChange={(event) => {
          const inputValue = event.target.value;
          if (inputValue === "exceptTags") {
            setIsExcludedForUserTags(true);
          } else {
            setIsExcludedForUserTags(false);
          }
          if (inputValue == "all") {
            setIsLimitedToTags(false);
            setTags([]);
          } else setIsLimitedToTags(true);
        }}
      >
        <option value="all">
          <Trans id="Visible to all users" />
        </option>
        <option value="onlyTags">
          <Trans id="Visible only to users in specific groups" />
        </option>
        <option value="exceptTags">
          <Trans id="Visible to all users except users from specific groups" />
        </option>
      </AssignmentSelect>
      {isLimitedToTags ? (
        <div className="space-y-3">
          <div className="font-semibold">
            <Trans id="User Groups" />
          </div>
          <div className="relative z-10">
            <PromptTagsInput
              data-element-id="agents-editor-user-groups-input"
              tags={nameUserGroupTags({
                tags: tags as any,
                orgUserGroups,
              })}
              setTags={setTags}
              allowNew={false}
              suggestions={orgUserGroups?.map((orgUserGroup) => ({
                id: orgUserGroup.id,
                name: orgUserGroup.title,
              }))}
              placeholder={translate("Select groups")}
            />
          </div>
          {orgUserGroups?.length ? null : (
            <ErrorMessage className="mt-1">
              <Trans id={"No groups found. Please go to Users & Groups page to set up groups"} />
            </ErrorMessage>
          )}
        </div>
      ) : null}
    </>
  );
}
