import type { FieldProps } from "../../../shared/ui/Field.tsx";
import { SelectField } from "../../../shared/ui/SelectField.tsx";
import type { Translate } from "../../../shared/types";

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
  translate: Translate;
}

export function AgentTrainingDataAccess({
  trainingDataAcessibility,
  setTrainingDataAcessibility,
  setTags,
  tags,
  knowledgeBaseTags,
  translate,
}: AgentTrainingDataAccessProps) {
  return (
    <div className="space-y-5">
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
          <Trans id="NOT allow to access to any data in knowledge base" />
        </option>
        <option value={TRAINING_DATA_ACCESSIBILITY.ALL}>
          <Trans id="Allow access to all data in knowledge base" />
        </option>
        <option value={TRAINING_DATA_ACCESSIBILITY.WITH_TAGS}>
          <Trans id="Only allow access to some knowledge base data based on tags" />
        </option>
      </AgentsEditorTrainingDataAccessSelect>
      {trainingDataAcessibility === TRAINING_DATA_ACCESSIBILITY.WITH_TAGS ? (
        <div className="space-y-3">
          <div className="font-semibold">
            <Trans id="Training Data Tags" />
          </div>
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
                  ? translate("Loading...")
                  : translate("Please select tags")
              }
            />
            {knowledgeBaseTags?.error ? (
              <ErrorMessage className="mt-1">
                <Trans id="Error while getting tags. Please try to reload the app or contact support" />
              </ErrorMessage>
            ) : knowledgeBaseTags?.data?.length ? null : (
              <ErrorMessage className="mt-1">
                <Trans id="No tags found. Please go to Knowledge Base page to set up tags." />
              </ErrorMessage>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function AgentsEditorTrainingDataAccessSelect(props: FieldProps) {
  return (
    <SelectField
      scale="selectLoose"
      layout="animated"
      className="rounded-md focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-700 border-gray-300 border"
      {...props}
    />
  );
}
