import { type ComponentProps, type Dispatch, useEffect, useState } from "react";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { InitialSystemInstructionField } from "./InitialSystemInstructionField.tsx";
import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.tsx";
import { CheckFlatIcon } from "../../shared/icons/libraryIcons.ts";
import { ModelParametersEditor } from "./ModelParametersEditor.tsx";
import { ModelSelector } from "./ModelSelector.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";

import { parameterGroups } from "./modelDefaults.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { useInstalledModels } from "./useInstalledModels.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.tsx";
import { DialogFooterButton } from "../../shared/ui/buttons/DialogFooterButton.tsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.tsx";

import type { Model, ToolCall, ModelParameters } from "../../shared/types";

interface ModelSettingsDialogProps {
  open: boolean | ToolCall;
  setOpen: (open: boolean) => void;
  modelInfo: Model;
  setModel: (draftModelID: string) => void;
  modelParameters: ModelParameters;
  onUpdateModelParameters: (draftModelParameters: ModelParameters) => void;
  streaming: any;
  setStreaming: (isStreaming: boolean) => void;
  systemMessage: any;
  setSystemMessage: Dispatch<any>;
  showSystemMessage?: boolean;
  allowChangeModel: boolean;
  showHeader?: boolean;
  isMultiModelMode: boolean;
  allowCustomModel?: boolean;
  modelEnabledMap?: any;
  systemModels?: any;
}

export function ModelSettingsDialog({
  open,
  setOpen,
  modelInfo,
  setModel,
  modelParameters,
  onUpdateModelParameters,
  streaming,
  setStreaming,
  systemMessage,
  setSystemMessage,
  showSystemMessage = true,
  allowChangeModel,
  showHeader = true,
  isMultiModelMode,
}: ModelSettingsDialogProps) {
  const currentModelID = modelInfo?.id;
  const [draftModelParameters, setDraftModelParameters] = useState(modelParameters);
  const [draftModelID, setDraftModelID] = useState(currentModelID);
  const [inputText, setInputText] = useState(systemMessage);
  const [isStreaming, setIsStreaming] = useState(streaming);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { links } = chatRuntimeContext.serverHostConfig || {};
  const { installedModels } = useInstalledModels();
  const canEditModelParameters = isChatFeatureEnabled(
    "modelParametersSettings",
    chatRuntimeContext.serverHostConfig?.chatFeatures,
  );
  useEffect(() => {
    if (currentModelID !== undefined) {
      setDraftModelID(currentModelID);
      setInputText(systemMessage);
      setDraftModelParameters(modelParameters);
      setIsStreaming(streaming);
    }
  }, [systemMessage, currentModelID, modelParameters, streaming]);
  const handleUpdateModelParameters = () => {
    setErrorMessage("");
    setModel?.(draftModelID);
    onUpdateModelParameters?.(draftModelParameters);
    setStreaming?.(isStreaming);
    setSystemMessage?.(inputText);
  };
  return (
    <AppDialog
      data-element-id="model-settings-dialog"
      size="3xl"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <div className="@container w-full">
        <div className="grid grid-cols-1 @[1000px]:grid-cols-2 gap-6">
          {showHeader ? (
            <div>
              <h2
                className="text-center text-xl font-semibold"
                data-element-id="model-settings-modal-title"
              >
                <span>
                  <Trans id="Model Settings" />
                </span>
              </h2>
              <ChatOnlyChangesNote>
                <Trans id="Changes are saved only for the current chat" />
              </ChatOnlyChangesNote>
            </div>
          ) : null}
          <div className="space-y-4 mt-4">
            {isMultiModelMode ? (
              <WarningConfirmCard>
                <div className="flex items-center gap-2">
                  <InfoCircleIcon className="w-5 h-5 shrink-0 text-yellow-500" aria-hidden="true" />
                  <YellowNoticeColumn>
                    <p>
                      <Trans id="In multi-model mode, changes here only apply to the models without custom parameter settings." />
                    </p>
                  </YellowNoticeColumn>
                </div>
              </WarningConfirmCard>
            ) : null}
            {allowChangeModel ? (
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <BlockFieldLabel>
                    <Trans id="Model" />
                  </BlockFieldLabel>
                </div>
                <ModelSelector
                  allModels={installedModels}
                  model={draftModelID}
                  setModel={setDraftModelID}
                  fieldVariant="outlined"
                />
              </div>
            ) : null}
            {showSystemMessage ? (
              <InitialSystemInstructionField
                setInputText={setInputText}
                links={links}
                inputText={inputText}
                handleUpdateModelParameters={handleUpdateModelParameters}
                setOpen={setOpen}
              />
            ) : null}
            <LabeledToggleSwitch
              data-element-id="model-settings-streaming-toggle"
              label={i18n._("Stream AI responses word by word")}
              description={i18n._(
                "Cost estimation will be less accurate when stream response is enabled.",
              )}
              enabled={isStreaming}
              setEnabled={setIsStreaming}
            />
            {canEditModelParameters ? (
              <div>
                <LinkButton
                  data-element-id="model-settings-advanced-toggle-button"
                  onClick={() => setIsAdvancedOpen((previousFlag) => !previousFlag)}
                  className="font-semibold cursor-pointer"
                >
                  {isAdvancedOpen ? "⏷" : "⏵"} <Trans id="Advanced Model Parameters" />
                </LinkButton>
                {isAdvancedOpen ? (
                  <div className="mt-2">
                    <ModelParametersEditor
                      modelParameters={draftModelParameters}
                      onPatchModelParameters={(event) =>
                        setDraftModelParameters((previousModelParameters) => ({
                          ...previousModelParameters,
                          ...event,
                        }))
                      }
                      supportedParameters={modelInfo?.supportedParameters || parameterGroups.global}
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
          {errorMessage ? <div className="text-red-500 text-sm mt-2">{errorMessage}</div> : null}
          <div className="text-center flex items-center justify-center gap-2">
            <ActionButton
              className="space-x-1 transition-colors whitespace-nowrap disabled:cursor-default"
              icon={<CheckFlatIcon className="w-4 h-4" />}
              data-element-id="save-model-settings-button"
              onClick={() => {
                handleUpdateModelParameters();
                setOpen(false);
              }}
            >
              <Trans id="Apply for current chat" />
            </ActionButton>
            <DialogFooterButton
              data-element-id="model-settings-cancel-button"
              onClick={() => {
                setDraftModelID(currentModelID);
                setInputText(systemMessage);
                setDraftModelParameters(modelParameters);
                setIsStreaming(streaming);
                setOpen(false);
              }}
            >
              <Trans id="Cancel" />
            </DialogFooterButton>
          </div>
        </div>
      </div>
    </AppDialog>
  );
}

function ChatOnlyChangesNote(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center mx-auto px-3 py-1 bg-yellow-300 rounded-full text-xs w-fit text-yellow-900 mt-2"
      {...props}
    />
  );
}
