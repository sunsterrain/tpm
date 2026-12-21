import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { useFinalizeResponseSettings } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ModelSearchInputView } from "./ModelSearchInputView.jsx";
export function FinalizeResponseResetPromptButtonView({
  availableModels,
  onSelected,
}) {
  let { _: s } = useLingui(),
    [finalizeResponseSettings] = useFinalizeResponseSettings({
      prompt: FINALIZE_RESPONSES_PROMPT,
    }),
    n = useServerHostConfig(),
    i =
      n?.metadata?.finalizeResponsePrompt?.trim() ||
      finalizeResponseSettings?.prompt?.trim() ||
      FINALIZE_RESPONSES_PROMPT,
    [r, l] = React.useState(i),
    [o, d] = React.useState(false);
  return (
    <div className="space-y-3">
      {o ? (
        <div className="space-y-2">
          <div className="text-sm font-medium text-slate-900 dark:text-white space-x-1">
            <span>
              <Trans id="Ha21G-" />
            </span>
            {r !== i ? (
              <button
                data-element-id="finalize-response-reset-prompt-button"
                onClick={() => l(i)}
                className="text-blue-500 hover:underline text-xs font-normal"
              >
                (<Trans id="L-rMC9" />)
              </button>
            ) : null}
          </div>
          <textarea
            autoFocus={true}
            data-element-id="finalize-prompt-input"
            rows={3}
            value={r}
            onChange={(e) => l(e.target.value)}
            placeholder={s({
              id: "RswDuF",
            })}
            className="w-full border-none focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-white/15 rounded-xl p-3 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-600 dark:placeholder:text-slate-400 font-normal leading-normal"
          />
        </div>
      ) : (
        <button
          data-element-id="edit-finalize-prompt-button"
          onClick={() => d(true)}
          className="flex items-center justify-start gap-1.5 text-sm text-blue-500 hover:underline"
        >
          <EditPencilIcon className="w-4 h-4" />
          <Trans id="o7tDCG" />
        </button>
      )}
      <div
        className={joinClassNames(
          o ? "border-t border-gray-200 dark:border-gray-600 pt-3" : "",
          "space-y-2",
        )}
      >
        <div className="text-xs text-slate-500 dark:text-slate-400">
          <Trans id="K-g2a5" />
        </div>
        <ModelSearchInputView
          onSelected={(e) =>
            onSelected({
              model: e,
              finalizePrompt: r,
            })
          }
          size="small"
          allModels={availableModels}
        />
      </div>
    </div>
  );
}
