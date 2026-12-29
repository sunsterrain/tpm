import type { Model } from "../../../shared/types"; import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { BroomIcon } from "../../../shared/icons/BroomIcon.tsx";
import { ModelSelector } from "../../models/ModelSelector.tsx";
import { PluginIcon } from "../../plugins/PluginIcon.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { EmbeddedPluginLabel } from "./EmbeddedChatElements.tsx";
import type { Plugin } from "../../../shared/types";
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
  const { _ } = useLingui();
  return (
    <SplitRow gap="4" wrapItems>
      {plugins.length ? (
        <Stack space="1">
          <Stack textSize="xs" weight="semibold">
            <Trans id="SQGxEV" /* Enabled plugins */ />
          </Stack>
          <Row justify="start" gap="4" wrapItems>
            {plugins.map((plugin) => (
              <EmbeddedPluginLabel key={plugin.uuid}>
                <PluginIcon plugin={plugin} />
                <span>{plugin.title}</span>
              </EmbeddedPluginLabel>
            ))}
          </Row>
        </Stack>
      ) : (
        <div />
      )}
      {showModelPicker ? (
        <Row justify="end">
          <Row justify="end" gap="2" maxWidth="sm">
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
              {...tooltip(
                _({
                  id: "B3nz9K" /* Clear context */,
                }),
              )}
            >
              <BroomIcon size="5" />
            </ThemedButton>
          </Row>
        </Row>
      ) : null}
    </SplitRow>
  );
}
