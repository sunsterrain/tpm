import "react/jsx-runtime";
import { SelectField } from "../../components/ui/SelectField.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { handleTagsOrgUserGroups } from "../../Agents.jsx";
import { ErrorMessage } from "../../components/ui/ErrorMessage.jsx";
export function AgentsEditorVisibilitySelect({
  _,
  orgUserGroups,
  setState10,
  setState8,
  setState9,
  state10,
  state8,
  state9,
}) {
  return (
    <>
      <SelectField
        data-element-id="agents-editor-visibility-select"
        variant="raisedLight"
        scale="selectLoose"
        rounded="md"
        layout="animated"
        value={state8 ? (state10 ? "exceptTags" : "onlyTags") : "all"}
        onChange={(event) => {
          let value = event.target.value;
          value === "exceptTags" ? setState10(true) : setState10(false);
          if (value == "all") {
            setState8(false);
            setState9([]);
          } else setState8(true);
        }}
      >
        <option value="all">
          <Trans id="tIbOVw" />
        </option>
        <option value="onlyTags">
          <Trans id="29GlL_" />
        </option>
        <option value="exceptTags">
          <Trans id="wZORIX" />
        </option>
      </SelectField>
      {state8 ? (
        <Stack space="3">
          <Stack weight="semibold">
            <Trans id="FLoqsu" />
          </Stack>
          <div className="relative z-10">
            <PromptTagsInput
              data-element-id="agents-editor-user-groups-input"
              tags={handleTagsOrgUserGroups({
                tags: state9,
                orgUserGroups,
              })}
              setTags={setState9}
              allowNew={false}
              suggestions={orgUserGroups?.map((orgUserGroup) => ({
                id: orgUserGroup.id,
                name: orgUserGroup.title,
              }))}
              placeholder={_({
                id: "H7uKqh",
              })}
            />
          </div>
          {orgUserGroups?.length ? null : (
            <ErrorMessage mt="1">
              <Trans id="lhVh7O" />
            </ErrorMessage>
          )}
        </Stack>
      ) : null}
    </>
  );
}
