import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { useFinalizeResponseSettings } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ModelSearchInputView } from "./ModelSearchInputView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";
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
    <Stack space="3">
      {flag ? (
        <Stack space="2">
          <Stack
            textSize="sm"
            weight="medium"
            className="text-slate-900 dark:text-white"
            spaceX="1"
          >
            <span>
              <Trans id="Ha21G-" />
            </span>
            {value !== trimmed ? (
              <button
                data-element-id="finalize-response-reset-prompt-button"
                onClick={() => setValue(trimmed)}
                className="text-blue-500 hover:underline text-xs font-normal"
              >
                (<Trans id="L-rMC9" />)
              </button>
            ) : null}
          </Stack>
          <textarea
            autoFocus={true}
            data-element-id="finalize-prompt-input"
            rows={3}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder={_({
              id: "RswDuF",
            })}
            className="w-full border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl p-3 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 font-normal leading-normal"
          />
        </Stack>
      ) : (
        <Button
          data-element-id="edit-finalize-prompt-button"
          onClick={() => setFlag(true)}
          layout="rowStart"
          gap="1.5"
          scale="sm"
          className="text-blue-500 hover:underline"
        >
          <EditPencilIcon className="w-4 h-4" />
          <Trans id="o7tDCG" />
        </Button>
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
    </Stack>
  );
}
