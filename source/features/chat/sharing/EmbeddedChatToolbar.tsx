import type { Model, Plugin } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { BroomIcon } from "../../../shared/icons/BroomIcon.tsx";
import { ModelSelector } from "../../models/ModelSelector.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";

import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface EmbeddedChatToolbarProps {
  plugins: Plugin[];
  showModelPicker: boolean;
  availableModels: Model[];
  model: string;
  onChangeModel: Dispatch<SetStateAction<string>>;
  onStartOver: (event: MouseEvent<any>) => void;
}

/** Top line of the embedded chat: its plugins on one side, the model and "start over" on the other. */
export function EmbeddedChatToolbar({
  plugins,
  showModelPicker,
  availableModels,
  model,
  onChangeModel,
  onStartOver,
}: EmbeddedChatToolbarProps) {
  const { _: translate } = useLingui();
  return (
    <div className="flex justify-between items-center gap-4 flex-wrap">
      {plugins.length ? (
        <div className="space-y-1">
          <div className="text-xs font-semibold">
            <Trans id="Enabled plugins" />
          </div>
          <div className="flex items-center justify-start gap-4 flex-wrap">
            {plugins.map((plugin) => (
              <div
                className="text-sm text-slate-500 inline-flex items-center justify-start gap-2"
                key={plugin.uuid}
              >
                <PluginIcon plugin={plugin} />
                <span>{plugin.title}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div />
      )}
      {showModelPicker ? (
        <div className="flex items-center justify-end">
          <div className="flex items-center justify-end gap-2 max-w-sm">
            <ModelSelector
              model={model}
              setModel={onChangeModel}
              allModels={availableModels}
              size="small"
            />
            <ThemedButton
              data-element-id="simple-chat-clear-context-button"
              onClick={onStartOver}
              theme="white"
              className="!w-10 !px-0 !aspect-square"
              {...tooltip(translate("Clear context"))}
            >
              <BroomIcon className="w-5 h-5" />
            </ThemedButton>
          </div>
        </div>
      ) : null}
    </div>
  );
}
