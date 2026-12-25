import { SelectField } from "../../components/ui/SelectField.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { handleTagsOrgUserGroups } from "../../Agents.jsx";
import { ErrorMessage } from "../../components/ui/ErrorMessage.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function AgentsEditorVisibilitySelect({
  _,
  orgUserGroups,
  setState10: setState,
  setState8,
  setState9: setTags,
  agentEditorState,
  agentEditorState2,
  tags,
}) {
  return (
    <>
      <SelectField
        data-element-id="agents-editor-visibility-select"
        variant="raisedLight"
        scale="selectLoose"
        rounded="md"
        layout="animated"
        value={
          agentEditorState2
            ? agentEditorState
              ? "exceptTags"
              : "onlyTags"
            : "all"
        }
        onChange={(event) => {
          const inputValue = event.target.value;
          if (inputValue === "exceptTags") {
            setState(true);
          } else {
            setState(false);
          }
          if (inputValue == "all") {
            setState8(false);
            setTags([]);
          } else setState8(true);
        }}
      >
        <option value="all">
          <Trans id="tIbOVw" /* Visible to all users */ />
        </option>
        <option value="onlyTags">
          <Trans id="29GlL_" /* Visible only to users in specific groups */ />
        </option>
        <option value="exceptTags">
          <Trans
            id="wZORIX" /* Visible to all users except users from specific groups */
          />
        </option>
      </SelectField>
      {agentEditorState2 ? (
        <Stack space="3">
          <Stack weight="semibold">
            <Trans id="FLoqsu" /* User Groups */ />
          </Stack>
          <Box position="relative" layer="10">
            <PromptTagsInput
              data-element-id="agents-editor-user-groups-input"
              tags={handleTagsOrgUserGroups({
                tags,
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
