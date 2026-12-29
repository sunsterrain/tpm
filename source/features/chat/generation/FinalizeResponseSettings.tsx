import type { Model } from "../../../shared/types";
import { Text } from "../../../shared/ui/Text.tsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { useFinalizeResponseSettings } from "../chatPreferences.ts";
import { useServerHostConfig } from "../../../services/api/serverHostConfig.ts";
import { FINALIZE_RESPONSES_PROMPT } from "../../../shared/constants/ApplicationConstants.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ModelSearchInput } from "../../models/ModelSearchInput.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";

function FinalizeInstructionSection(props: StackProps) {
  return <Stack textSize="sm" weight="medium" tone="strong" spaceX="1" {...props} />;
}

function FinalizePromptTextArea(props: FieldProps) {
  return (
    <TextAreaField
      variant="soft15"
      layout="filled"
      text="fine"
      rounded="xl"
      fullWidth
      font="normal"
      leading="normal"
      p="3"
      {...props}
    />
  );
}

interface FinalizeResponseSettingsProps {
  availableModels: Model[];
  onSelected: (value: { model: Model; finalizePrompt: any }) => void;
}

export function FinalizeResponseSettings({
  availableModels,
  onSelected,
}: FinalizeResponseSettingsProps) {
  const { _ } = useLingui();
  const [finalizeResponseSettings] = useFinalizeResponseSettings({
    prompt: FINALIZE_RESPONSES_PROMPT,
  });
  const serverHostConfig = useServerHostConfig();
  const trimmed =
    serverHostConfig?.metadata?.finalizeResponsePrompt?.trim() ||
    finalizeResponseSettings?.prompt?.trim() ||
    FINALIZE_RESPONSES_PROMPT;
  const [finalizePrompt, setFinalizePrompt] = useState(trimmed);
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  return (
    <Stack space="3">
      {isEditingPrompt ? (
        <Stack space="2">
          <FinalizeInstructionSection>
            <span>
              <Trans id="Ha21G-" /* Finalize instruction */ />
            </span>
            {finalizePrompt !== trimmed ? (
              <LinkButton
                data-element-id="finalize-response-reset-prompt-button"
                onClick={() => setFinalizePrompt(trimmed)}
                weight="normal"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            ) : null}
          </FinalizeInstructionSection>
          <FinalizePromptTextArea
            autoFocus={true}
            data-element-id="finalize-prompt-input"
            rows={3}
            value={finalizePrompt}
            onChange={(event) => setFinalizePrompt(event.target.value)}
            placeholder={_({
              id: "RswDuF" /* E.g., Combine the best parts of each response into one answer. */,
            })}
          />
        </Stack>
      ) : (
        <LinkButton
          data-element-id="edit-finalize-prompt-button"
          onClick={() => setIsEditingPrompt(true)}
          layout="rowStart"
          gap="1.5"
          scale="sm"
        >
          <EditPencilIcon size="4" />
          <Trans id="o7tDCG" /* Edit finalize instruction */ />
        </LinkButton>
      )}
      <Stack
        space="2"
        line={isEditingPrompt ? "grayMid" : undefined}
        pt={isEditingPrompt ? "3" : undefined}
        borderTop={isEditingPrompt}
      >
        <Text as="div" scale="xs" tone="soft">
          <Trans id="K-g2a5" /* Select the model that generates the finalized response: */ />
        </Text>
        <ModelSearchInput
          onSelected={(event) =>
            onSelected({
              model: event,
              finalizePrompt,
            })
          }
          size="small"
          allModels={availableModels}
        />
      </Stack>
    </Stack>
  );
}
