import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { useFinalizeResponseSettings } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ModelSearchInputView } from "./ModelSearchInputView.jsx";
import { Stack2, Stack3 } from "../components/layout/Stack.jsx";
import { FinalizeResponseResetPromptButton } from "../components/buttons/FinalizeResponseResetPromptButton.jsx";
import { FinalizePromptInput } from "../components/forms/FinalizePromptInput.jsx";
import { EditFinalizePromptButton } from "../components/buttons/EditFinalizePromptButton.jsx";
import { MutedCaptionBlock } from "../components/text/Muted.jsx";
export function FinalizeResponseResetPromptButtonView({
  availableModels,
  onSelected,
}) {
  let { _: _ } = useLingui(),
    [finalizeResponseSettings] = useFinalizeResponseSettings({
      prompt: FINALIZE_RESPONSES_PROMPT,
    }),
    serverHostConfig = useServerHostConfig(),
    trimmed =
      serverHostConfig?.metadata?.finalizeResponsePrompt?.trim() ||
      finalizeResponseSettings?.prompt?.trim() ||
      FINALIZE_RESPONSES_PROMPT,
    [value, setValue] = React.useState(trimmed),
    [flag, setFlag] = React.useState(false);
  return (
    <Stack3>
      {flag ? (
        <Stack2>
          <div className="text-sm font-medium text-slate-900 dark:text-white space-x-1">
            <span>
              <Trans id="Ha21G-" />
            </span>
            {value !== trimmed ? (
              <FinalizeResponseResetPromptButton
                onClick={() => setValue(trimmed)}
              >
                (<Trans id="L-rMC9" />)
              </FinalizeResponseResetPromptButton>
            ) : null}
          </div>
          <FinalizePromptInput
            autoFocus={true}
            rows={3}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={_({
              id: "RswDuF",
            })}
          />
        </Stack2>
      ) : (
        <EditFinalizePromptButton onClick={() => setFlag(true)}>
          <EditPencilIcon className="w-4 h-4" />
          <Trans id="o7tDCG" />
        </EditFinalizePromptButton>
      )}
      <div
        className={joinClassNames(
          flag ? "border-t border-gray-200 dark:border-gray-600 pt-3" : "",
          "space-y-2",
        )}
      >
        <MutedCaptionBlock>
          <Trans id="K-g2a5" />
        </MutedCaptionBlock>
        <ModelSearchInputView
          onSelected={(event) =>
            onSelected({
              model: event,
              finalizePrompt: value,
            })
          }
          size="small"
          allModels={availableModels}
        />
      </div>
    </Stack3>
  );
}
