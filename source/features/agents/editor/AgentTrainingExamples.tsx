import { Stack } from "../../../shared/ui/Stack.tsx";
import { OneTrainingExampleBlock } from "../ui/OneTrainingExampleBlock.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Trans } from "@lingui/react";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import {
  AgentsEditorTrainingExampleUserText,
  AgentsEditorTrainingExampleAssistantText,
} from "./AgentMemoryElements.tsx";
import type { Message, Translate } from "../../../shared/types";
import type { Dispatch, KeyboardEvent, SetStateAction } from "react";

interface AgentTrainingExamplesProps {
  trainingExamples: Partial<Message>[];
  setTrainingExamples: Dispatch<SetStateAction<Partial<Message>[]>>;
  isGeneratingFields: boolean;
  isUpdating: boolean;
  _: Translate;
  handleTextAreaFieldKeyDown: (event: KeyboardEvent<any>) => void;
}

export function AgentTrainingExamples({
  trainingExamples,
  setTrainingExamples,
  isGeneratingFields,
  isUpdating,
  _,
  handleTextAreaFieldKeyDown,
}: AgentTrainingExamplesProps) {
  return (
    <div>
      <Stack space="4">
        {trainingExamples.map((trainingExample, index) => (
          <OneTrainingExampleBlock data-element-key={trainingExample.id} key={trainingExample.id}>
            <div>
              <SplitRow gap="2" mb="2">
                <Stack weight="semibold" mb="1">
                  <Trans id="y9LVx0" /* User Message */ />:
                </Stack>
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
                  weight="semibold"
                  tone="error"
                  underlineOnHover
                >
                  <Trans id="t_YqKh" /* Remove */ />
                </ConfirmationButton>
              </SplitRow>
              <AgentsEditorTrainingExampleUserText
                data-element-id="agents-editor-training-example-user-textarea"
                data-element-key={trainingExample.id}
                disabled={isGeneratingFields || isUpdating}
                rows={3}
                placeholder={_({
                  id: "QOqjv5" /* User message */,
                })}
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
              <Stack weight="semibold" my="2">
                <Trans id="fyOcj3" /* Assistant Response: */ />
              </Stack>
              <AgentsEditorTrainingExampleAssistantText
                data-element-id="agents-editor-training-example-assistant-textarea"
                data-element-key={trainingExample.id}
                disabled={isGeneratingFields || isUpdating}
                rows={3}
                placeholder={_({
                  id: "4rpXj6" /* Assistant response */,
                })}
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
      </Stack>
    </div>
  );
}
