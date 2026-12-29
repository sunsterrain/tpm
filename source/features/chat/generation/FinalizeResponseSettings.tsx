import type { Model } from "../../../shared/types";

import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { useFinalizeResponseSettings } from "../chatPreferences.ts";
import { useServerHostConfig } from "../../../services/api/serverHostConfig.ts";
import { FINALIZE_RESPONSES_PROMPT } from "../../../shared/constants/ApplicationConstants.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { ModelSearchInput } from "../../models/ModelSearchInput.tsx";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";

function FinalizePromptTextArea(props: FieldProps) {
  return (
    <TextAreaField
      variant="soft15"
      layout="filled"
      className="text-base sm:text-sm rounded-xl w-full font-normal leading-normal p-3"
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
  const { _: translate } = useLingui();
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
    <div className="space-y-3">
      {isEditingPrompt ? (
        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-900 dark:text-white space-x-1">
            <span>
              <Trans id="Finalize instruction" />
            </span>
            {finalizePrompt !== trimmed ? (
              <LinkButton
                data-element-id="finalize-response-reset-prompt-button"
                onClick={() => setFinalizePrompt(trimmed)}
                className="font-normal text-xs"
              >
                (<Trans id="Reset to default" />)
              </LinkButton>
            ) : null}
          </div>
          <FinalizePromptTextArea
            autoFocus={true}
            data-element-id="finalize-prompt-input"
            rows={3}
            value={finalizePrompt}
            onChange={(event) => setFinalizePrompt(event.target.value)}
            placeholder={translate(
              "E.g., Combine the best parts of each response into one answer.",
            )}
          />
        </div>
      ) : (
        <LinkButton
          data-element-id="edit-finalize-prompt-button"
          onClick={() => setIsEditingPrompt(true)}
          className="flex items-center justify-start gap-1.5 text-sm"
        >
          <EditPencilIcon className="w-4 h-4" />
          <Trans id="Edit finalize instruction" />
        </LinkButton>
      )}
      <div
        className={`space-y-2 ${isEditingPrompt ? "border-gray-200 dark:border-gray-600" : ""} ${isEditingPrompt ? "pt-3" : ""} ${isEditingPrompt ? "border-t" : ""}`}
      >
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <Trans id="Select the model that generates the finalized response:" />
        </div>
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
      </div>
    </div>
  );
}
