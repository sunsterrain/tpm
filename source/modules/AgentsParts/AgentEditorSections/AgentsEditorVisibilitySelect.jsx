import * as ReactJsxRuntime from "react/jsx-runtime";
import { Field } from "../../components/ui/Field.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { PromptTagsInput } from "../../agents/PromptTagsInput.jsx";
import { handleTagsOrgUserGroups } from "../../Agents.jsx";
import { Text } from "../../components/ui/Text.jsx";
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
    <ReactJsxRuntime.Fragment>
      <Field
        as="select"
        data-element-id="agents-editor-visibility-select"
        variant="raisedLight"
        scale="selectLoose"
        rounded="md"
        layout="animated"
        value={state8 ? (state10 ? "exceptTags" : "onlyTags") : "all"}
        onChange={(event) => {
          let value = event.target.value;
          "exceptTags" === value ? setState10(true) : setState10(false);
          if ("all" == value) {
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
      </Field>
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
            <Text as="p" tone="error" scale="sm" className="mt-1">
              <Trans id="lhVh7O" />
            </Text>
          )}
        </Stack>
      ) : null}
    </ReactJsxRuntime.Fragment>
  );
}
