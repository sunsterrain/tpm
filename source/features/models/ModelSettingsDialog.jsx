import { InitialSystemInstructionField } from "./InitialSystemInstructionField.jsx";
import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.jsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.jsx";
import { useEffect, useState } from "react";
import { CheckFlatIcon } from "../../shared/icons/CheckFlatIcon.jsx";
import { ModelParametersEditor } from "./ModelParametersEditor.jsx";
import { ModelSelector } from "./ModelSelector.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";

import { parameterGroups } from "./modelDefaults.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { useInstalledModels } from "./useInstalledModels.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";

import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.jsx";
import { DialogFooterButton } from "../../shared/ui/buttons/DialogFooterButton.jsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.jsx";
import {
  ChatOnlyChangesNote,
  SaveModelSettingsButton,
} from "./ModelSettingsDialogElements.jsx";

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
}) {
  const currentModelID = modelInfo?.id;
  const [draftModelParameters, setDraftModelParameters] =
    useState(modelParameters);
  const [draftModelID, setDraftModelID] = useState(currentModelID);
  const [inputText, setInputText] = useState(systemMessage);
  const [isStreaming, setIsStreaming] = useState(streaming);
  const [errorMessage, setErrorMessage] = useState(null);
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
                <Trans
                  id="P-2e0U" /* Changes are saved only for the current chat */
                />
              </ChatOnlyChangesNote>
            </div>
          ) : null}
          <Stack space="4" mt="4">
            {isMultiModelMode ? (
              <WarningConfirmCard>
                <Row gap="2">
                  <InfoCircleIcon
                    className="h-5 w-5 text-yellow-500 shrink-0"
                    aria-hidden="true"
                  />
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
                  inputClassName="w-full cursor-default !rounded-md bg-white text-start text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white"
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
                  onClick={() =>
                    setIsAdvancedOpen((previousFlag) => !previousFlag)
                  }
                  weight="semibold"
                  cursor="pointer"
                >
                  {isAdvancedOpen ? "⏷" : "⏵"}{" "}
                  <Trans id="mGLgVd" /* Advanced Model Parameters */ />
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
                      supportedParameters={
                        modelInfo?.supportedParameters || parameterGroups.global
                      }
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
              data-element-id="save-model-settings-button"
              onClick={() => {
                handleUpdateModelParameters();
                setOpen(false);
              }}
            >
              <CheckFlatIcon className="w-4 h-4" />
              <span>
                <Trans id="5zTU9p" /* Apply for current chat */ />
              </span>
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
