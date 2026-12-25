import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { useFinalizeResponseSettings } from "../chatPreferences.js";
import { useServerHostConfig } from "../../../application/ServerHostConfigContext.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../../../shared/constants/ApplicationConstants.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ModelSearchInput } from "../../models/ModelSearchInput.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { LinkButton } from "../../../shared/ui/LinkButton.jsx";
import { MutedCaptionBlock } from "../../../shared/ui/common/MutedCaptionBlock.jsx";
import {
  FinalizeInstructionSection,
  FinalizePromptTextArea,
} from "./FinalizeResponseResetPromptButtonElements.jsx";

export function FinalizeResponseResetPromptButton({
  availableModels,
  onSelected,
}) {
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
          <EditPencilIcon className="w-4 h-4" />
          <Trans id="o7tDCG" /* Edit finalize instruction */ />
        </LinkButton>
      )}
      <Stack
        space="2"
        line={isEditingPrompt ? "grayMid" : undefined}
        pt={isEditingPrompt ? "3" : undefined}
        borderTop={isEditingPrompt}
      >
        <MutedCaptionBlock>
          <Trans
            id="K-g2a5" /* Select the model that generates the finalized response: */
          />
        </MutedCaptionBlock>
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
