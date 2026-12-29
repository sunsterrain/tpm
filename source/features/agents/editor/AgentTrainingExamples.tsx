import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";

import { OneTrainingExampleBlock } from "../ui/OneTrainingExampleBlock.tsx";

import { Trans } from "@lingui/react";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";

import type { Message, Translate } from "../../../shared/types";
import type { Dispatch, KeyboardEvent, SetStateAction } from "react";

interface AgentTrainingExamplesProps {
  trainingExamples: Partial<Message>[];
  setTrainingExamples: Dispatch<SetStateAction<Partial<Message>[]>>;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  translate: Translate;
  handleTextAreaFieldKeyDown: (event: KeyboardEvent<any>) => void;
}

export function AgentTrainingExamples({
  trainingExamples,
  setTrainingExamples,
  isGeneratingFields,
  isUpdating,
  translate,
  handleTextAreaFieldKeyDown,
}: AgentTrainingExamplesProps) {
  return (
    <div>
      <div className="space-y-4">
        {trainingExamples.map((trainingExample, index) => (
          <OneTrainingExampleBlock data-element-key={trainingExample.id} key={trainingExample.id}>
            <div>
              <div className="flex justify-between items-center gap-2 mb-2">
                <div className="font-semibold mb-1">
                  <Trans id="User Message" />:
                </div>
                <ConfirmationButton
                  data-element-id="agents-editor-training-example-delete-button"
                  data-element-key={trainingExample.id}
                  onConfirmed={() => {
                    setTrainingExamples((previousTrainingExamples) =>
                      previousTrainingExamples.filter(
                        (example, exampleIndex) => exampleIndex !== index,
                      ),
                    );
                  }}
                  className="font-semibold text-red-500 hover:underline"
                >
                  <Trans id="Remove" />
                </ConfirmationButton>
              </div>
              <TextAreaField
                variant="raisedLight"
                scale="roomy"
                className="rounded-md dark:focus:border-blue-500 dark:border-gray-500"
                layout="animated"
                data-element-id="agents-editor-training-example-user-textarea"
                data-element-key={trainingExample.id}
                disabled={isGeneratingFields || isUpdating}
                rows={3}
                placeholder={translate("User message")}
                onKeyDown={handleTextAreaFieldKeyDown}
                value={trainingExample.userText}
                onChange={(event) => {
                  setTrainingExamples((previousTrainingExamples) => {
                    const nextItems = [...previousTrainingExamples];
                    nextItems[index].userText = event.target.value;
                    return nextItems;
                  });
                }}
              />
            </div>
            <div>
              <div className="font-semibold my-2">
                <Trans id="Assistant Response:" />
              </div>
              <TextAreaField
                variant="raisedLight"
                scale="roomy"
                className="rounded-md dark:border-gray-600"
                layout="animated"
                data-element-id="agents-editor-training-example-assistant-textarea"
                data-element-key={trainingExample.id}
                disabled={isGeneratingFields || isUpdating}
                rows={3}
                placeholder={translate("Assistant response")}
                onKeyDown={handleTextAreaFieldKeyDown}
                value={trainingExample.assistantText}
                onChange={(event) => {
                  setTrainingExamples((previousTrainingExamples) => {
                    const nextItems = [...previousTrainingExamples];
                    nextItems[index].assistantText = event.target.value;
                    return nextItems;
                  });
                }}
              />
            </div>
          </OneTrainingExampleBlock>
        ))}
      </div>
    </div>
  );
}
