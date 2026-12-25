import { LabeledToggleSwitch } from "../../shared/ui/LabeledToggleSwitch.jsx";
import { InfoCircleIcon } from "../../shared/icons/InfoCircleIcon.jsx";
import { useEffect, useState } from "react";
import { CheckIcon } from "../../shared/icons/ReactIconsMediumPack.js";
import { ModelParametersEditor } from "./ModelParametersEditor.jsx";
import { ModelSelector } from "./ModelSelector.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { defaultSystemPrompt } from "../chat/generation/prompts.js";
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
import { TextLink } from "../../shared/ui/TextLink.jsx";
import { BlockFieldLabel } from "../../shared/ui/fields/BlockFieldLabel.jsx";
import { DialogFooterButton } from "../../shared/ui/buttons/DialogFooterButton.jsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.jsx";
import {
  ChatOnlyChangesNote,
  InitialSystemInstructionSection,
  NewSystemInstructionTextArea,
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
  const model2 = modelInfo?.id;
  const [modelParameters2, setModelParameters] = useState(modelParameters);
  const [model, setModel2] = useState(model2);
  const [inputText, setInputText] = useState(systemMessage);
  const [isStreaming, setIsStreaming] = useState(streaming);
  const [_, set_] = useState(null);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const { links } = chatRuntimeContext.serverHostConfig || {};
  const { installedModels } = useInstalledModels();
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "modelParametersSettings",
    chatRuntimeContext.serverHostConfig?.chatFeatures,
  );
  useEffect(() => {
    if (model2 !== undefined) {
      setModel2(model2);
      setInputText(systemMessage);
      setModelParameters(modelParameters);
      setIsStreaming(streaming);
    }
  }, [systemMessage, model2, modelParameters, streaming]);
  const handleUpdateModelParameters = () => {
    set_("");
    setModel?.(model);
    onUpdateModelParameters?.(modelParameters2);
    setStreaming?.(isStreaming);
    setSystemMessage?.(inputText);
  };
  return (
    <AppDialog
      data-element-id="model-settings-dialog"
      max={true}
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
                  model={model}
                  setModel={setModel2}
                  inputClassName="w-full cursor-default !rounded-md bg-white text-start text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white"
                />
              </Stack>
            ) : null}
            {showSystemMessage ? (
              <div>
                <SplitRow>
                  <InitialSystemInstructionSection>
                    <Trans id="MfdckZ" /* Initial System Instruction */ />{" "}
                    <LinkButton
                      data-element-id="model-settings-system-instruction-reset-button"
                      onClick={() => setInputText(defaultSystemPrompt)}
                      scale="xs"
                    >
                      (<Trans id="L-rMC9" /* Reset to default */ />)
                    </LinkButton>
                  </InitialSystemInstructionSection>
                  <TextLink
                    data-element-id="model-settings-system-instruction-help-link"
                    className="text-xs"
                    variant="link"
                    target="_blank"
                    rel="noreferrer noopener"
                    href={
                      links?.initialSystemInstructionGuide ||
                      "/guide/initial-system-instruction"
                    }
                  >
                    <Trans id="zwWKhA" /* Learn more */ />
                    {" →"}
                  </TextLink>
                </SplitRow>
                <NewSystemInstructionTextArea
                  data-element-id="new-system-instruction"
                  placeholder={i18n._({
                    id: "rHUldn" /* You are a helpful AI assistant. */,
                  })}
                  value={inputText}
                  rows={3}
                  onChange={(event) => setInputText(event.target.value)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      (event.metaKey || event.ctrlKey)
                    ) {
                      handleUpdateModelParameters();
                      setOpen(false);
                    }
                  }}
                />
              </div>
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
            {isChatFeatureEnabledResult ? (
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
                      modelParameters={modelParameters2}
                      onPatchModelParameters={(event) =>
                        setModelParameters((previousModelParameters) => ({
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
          {_ ? (
            <Stack tone="error" textSize="sm" mt="2">
              {_}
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
              <CheckIcon className="w-4 h-4" />
              <span>
                <Trans id="5zTU9p" /* Apply for current chat */ />
              </span>
            </SaveModelSettingsButton>
            <DialogFooterButton
              data-element-id="model-settings-cancel-button"
              onClick={() => {
                setModel2(model2);
                setInputText(systemMessage);
                setModelParameters(modelParameters);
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
