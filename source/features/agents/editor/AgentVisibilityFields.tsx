import type { UserGroup } from "../../../shared/types";
import type { Translate } from "../../../shared/types";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { PromptTagsInput } from "../PromptTagsInput.tsx";
import { nameUserGroupTags } from "../agentsPageHelpers.ts";
import { ErrorMessage } from "../../../shared/ui/ErrorMessage.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { AssignmentSelect } from "../ui/AssignmentSelect.tsx";
import type { Dispatch, SetStateAction } from "react";

interface AgentVisibilityFieldsProps {
  _: Translate;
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
  _,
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
          <Trans id="tIbOVw" /* Visible to all users */ />
        </option>
        <option value="onlyTags">
          <Trans id="29GlL_" /* Visible only to users in specific groups */ />
        </option>
        <option value="exceptTags">
          <Trans id="wZORIX" /* Visible to all users except users from specific groups */ />
        </option>
      </AssignmentSelect>
      {isLimitedToTags ? (
        <Stack space="3">
          <Stack weight="semibold">
            <Trans id="FLoqsu" /* User Groups */ />
          </Stack>
          <Box position="relative" layer="10">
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
              placeholder={_({
                id: "H7uKqh" /* Select groups */,
              })}
            />
          </Box>
          {orgUserGroups?.length ? null : (
            <ErrorMessage mt="1">
              <Trans
                id="lhVh7O" /* No groups found. Please go to Users & Groups page to set up groups */
              />
            </ErrorMessage>
          )}
        </Stack>
      ) : null}
    </>
  );
}
