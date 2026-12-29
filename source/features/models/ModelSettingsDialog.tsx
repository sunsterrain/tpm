import { InitialSystemInstructionField } from "./InitialSystemInstructionField.tsx";
import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.tsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.tsx";
import { useEffect, useState } from "react";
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
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.tsx";
import { DialogFooterButton } from "../../shared/ui/buttons/DialogFooterButton.tsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.tsx";
import { ChatOnlyChangesNote, SaveModelSettingsButton } from "./ModelSettingsDialogElements.tsx";
import type { Model, ToolCall, ModelParameters } from "../../shared/types";
import type { SetStateAction, Dispatch } from "react";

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
      <ContainerBox fullWidth>
        <ResponsiveGrid
          columns={{
            base: 1,
            "@1000": 2,
          }}
          gap={6}
        >
          {showHeader ? (
            <div>
              <DialogHeading data-element-id="model-settings-modal-title">
                <span>
                  <Trans id="VdtyvK" /* Model Settings */ />
                </span>
              </DialogHeading>
              <ChatOnlyChangesNote>
                <Trans id="P-2e0U" /* Changes are saved only for the current chat */ />
              </ChatOnlyChangesNote>
            </div>
          ) : null}
          <Stack space="4" mt="4">
            {isMultiModelMode ? (
              <WarningConfirmCard>
                <Row gap="2">
                  <InfoCircleIcon size="5" noShrink tone="yellow-500" aria-hidden="true" />
                  <YellowNoticeColumn>
                    <p>
                      <Trans
                        id="5qctn8" /* In multi-model mode, changes here only apply to the models without custom parameter settin... */
                      />
                    </p>
                  </YellowNoticeColumn>
                </Row>
              </WarningConfirmCard>
            ) : null}
            {allowChangeModel ? (
              <Stack space="2">
                <SplitRow>
                  <BlockFieldLabel>
                    <Trans id="scu3wk" /* Model */ />
                  </BlockFieldLabel>
                </SplitRow>
                <ModelSelector
                  allModels={installedModels}
                  model={draftModelID}
                  setModel={setDraftModelID}
                  fieldVariant="outlined"
                />
              </Stack>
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
              label={i18n._({
                id: "c7CCr7" /* Stream AI responses word by word */,
              })}
              description={i18n._({
                id: "bW1s55" /* Cost estimation will be less accurate when stream response is enabled. */,
              })}
              enabled={isStreaming}
              setEnabled={setIsStreaming}
            />
            {canEditModelParameters ? (
              <div>
                <LinkButton
                  data-element-id="model-settings-advanced-toggle-button"
                  onClick={() => setIsAdvancedOpen((previousFlag) => !previousFlag)}
                  weight="semibold"
                  cursor="pointer"
                >
                  {isAdvancedOpen ? "⏷" : "⏵"} <Trans id="mGLgVd" /* Advanced Model Parameters */ />
                </LinkButton>
                {isAdvancedOpen ? (
                  <Stack mt="2">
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
                  </Stack>
                ) : null}
              </div>
            ) : null}
          </Stack>
          {errorMessage ? (
            <Stack tone="error" textSize="sm" mt="2">
              {errorMessage}
            </Stack>
          ) : null}
          <CenteredActions gap="2">
            <SaveModelSettingsButton
              icon={<CheckFlatIcon className="w-4 h-4" />}
              data-element-id="save-model-settings-button"
              onClick={() => {
                handleUpdateModelParameters();
                setOpen(false);
              }}
            >
              <Trans id="5zTU9p" /* Apply for current chat */ />
            </SaveModelSettingsButton>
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
              <Trans id="dEgA5A" /* Cancel */ />
            </DialogFooterButton>
          </CenteredActions>
        </ResponsiveGrid>
      </ContainerBox>
    </AppDialog>
  );
}
