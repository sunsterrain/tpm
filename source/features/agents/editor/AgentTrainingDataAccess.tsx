import type { Translate } from "../../../shared/types";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { AgentsEditorTrainingDataAccessSelect } from "./AgentMemoryElements.tsx";
import { TRAINING_DATA_ACCESSIBILITY } from "../../knowledge/knowledgeSources.ts";
import { Trans } from "@lingui/react";
import { PromptTagsInput } from "../PromptTagsInput.tsx";
import { ErrorMessage } from "../../../shared/ui/ErrorMessage.tsx";
import type { Dispatch, SetStateAction } from "react";

interface AgentTrainingDataAccessProps {
  trainingDataAcessibility: string | undefined;
  setTrainingDataAcessibility: Dispatch<SetStateAction<string | undefined>>;
  setTags: (
    tags:
      | { id: string; name: string }[]
      | ((prevState: { id: string; name: string }[]) => { id: string; name: string }[])
      | (string | { name: string; id: string })[],
  ) => void;
  tags: { id: string; name: string }[];
  knowledgeBaseTags: any;
  _: Translate;
}

export function AgentTrainingDataAccess({
  trainingDataAcessibility,
  setTrainingDataAcessibility,
  setTags,
  tags,
  knowledgeBaseTags,
  _,
}: AgentTrainingDataAccessProps) {
  return (
    <Stack space="5">
      <AgentsEditorTrainingDataAccessSelect
        data-element-id="agents-editor-training-data-access-select"
        value={trainingDataAcessibility === undefined ? "ALL" : trainingDataAcessibility}
        onChange={(event) => {
          setTrainingDataAcessibility(event.target.value);
          if (event.target.value !== TRAINING_DATA_ACCESSIBILITY.WITH_TAGS) {
            setTags([]);
          }
        }}
      >
        <option value={TRAINING_DATA_ACCESSIBILITY.NONE}>
          <Trans id="F4BUzD" /* NOT allow to access to any data in knowledge base */ />
        </option>
        <option value={TRAINING_DATA_ACCESSIBILITY.ALL}>
          <Trans id="u6njmO" /* Allow access to all data in knowledge base */ />
        </option>
        <option value={TRAINING_DATA_ACCESSIBILITY.WITH_TAGS}>
          <Trans id="TnJB0v" /* Only allow access to some knowledge base data based on tags */ />
        </option>
      </AgentsEditorTrainingDataAccessSelect>
      {trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
        <Stack space="3">
          <Stack weight="semibold">
            <Trans id="eS4XLX" /* Training Data Tags */ />
          </Stack>
          <div>
            <PromptTagsInput
              data-element-id="agents-editor-training-data-tags-input"
              tags={tags}
              setTags={(tags) => {
                setTags(tags);
              }}
              allowNew={false}
              suggestions={knowledgeBaseTags?.data?.map((item: any) => ({
                id: item,
                name: item,
              }))}
              placeholder={
                knowledgeBaseTags?.loading
                  ? _({
                      id: "Z3FXyt" /* Loading... */,
                    })
                  : _({
                      id: "eCy9ZM" /* Please select tags */,
                    })
              }
            />
            {knowledgeBaseTags?.error ? (
              <ErrorMessage mt="1">
                <Trans
                  id="zDlgr8" /* Error while getting tags. Please try to reload the app or contact support */
                />
              </ErrorMessage>
            ) : knowledgeBaseTags?.data?.length ? null : (
              <ErrorMessage mt="1">
                <Trans
                  id="Qb8eR8" /* No tags found. Please go to Knowledge Base page to set up tags. */
                />
              </ErrorMessage>
            )}
          </div>
        </Stack>
      ) : null}
    </Stack>
  );
}
