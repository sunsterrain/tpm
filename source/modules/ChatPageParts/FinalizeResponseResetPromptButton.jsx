import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { useFinalizeResponseSettings } from "../ChatPage.jsx";
import "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ModelSearchInput } from "./ModelSearchInput.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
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
  const [trimmed2, setTrimmed2] = useState(trimmed);
  const [isEditingPrompt, setIsEditingPrompt] = useState(false);
  return (
    <Stack space="3">
      {isEditingPrompt ? (
        <Stack space="2">
          <Stack textSize="sm" weight="medium" tone="strong" spaceX="1">
            <span>
              <Trans id="Ha21G-" /* Finalize instruction */ />
            </span>
            {trimmed2 !== trimmed ? (
              <LinkButton
                data-element-id="finalize-response-reset-prompt-button"
                onClick={() => setTrimmed2(trimmed)}
                weight="normal"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            ) : null}
          </Stack>
          <TextAreaField
            autoFocus={true}
            data-element-id="finalize-prompt-input"
            rows={3}
            value={trimmed2}
            onChange={(event) => setTrimmed2(event.target.value)}
            placeholder={_({
              id: "RswDuF" /* E.g., Combine the best parts of each response into one answer. */,
            })}
            variant="soft15"
            layout="filled"
            text="fine"
            rounded="xl"
            fullWidth
            font="normal"
            leading="normal"
            p="3"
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
              finalizePrompt: trimmed2,
            })
          }
          size="small"
          allModels={availableModels}
        />
      </Stack>
    </Stack>
  );
}
