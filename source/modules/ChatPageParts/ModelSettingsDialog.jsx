import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import { CheckIcon } from "../icons/ReactIconsMediumPack.jsx";
import { ModelParametersEditor } from "../providers/ModelParametersEditor.jsx";
import { ModelSelector } from "../providers/ModelSelector.jsx";
import { AppDialog } from "../Dialog.jsx";
import {
  isChatFeatureEnabled,
  defaultSystemPrompt,
  parameterGroups,
} from "../ChatUtilities.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { YellowNoticeColumn } from "../components/common/YellowNoticeColumn.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
import { Box } from "../components/ui/Box.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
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
  const [systemMessage2, setSystemMessage2] = useState(systemMessage);
  const [enabled, setEnabled] = useState(streaming);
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
      setSystemMessage2(systemMessage);
      setModelParameters(modelParameters);
      setEnabled(streaming);
    }
  }, [systemMessage, model2, modelParameters, streaming]);
  const handleUpdateModelParameters = () => {
    set_("");
    setModel?.(model);
    onUpdateModelParameters?.(modelParameters2);
    setStreaming?.(enabled);
    setSystemMessage?.(systemMessage2);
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
              <CenteredRow
                mx="auto"
                px="3"
                py="1"
                className="bg-yellow-300"
                rounded="full"
                textSize="xs"
                fitWidth
                extraClassName="text-yellow-900"
                mt="2"
              >
                <Trans
                  id="P-2e0U" /* Changes are saved only for the current chat */
                />
              </CenteredRow>
            </div>
          ) : null}
          <Stack space="4" mt="4">
            {isMultiModelMode ? (
              <Box
                line="yellow"
                padding="4"
                rounded="xl"
                bordered
                fill="warning"
                className="dark:bg-yellow-900/30"
              >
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
              </Box>
            ) : null}
            {allowChangeModel ? (
              <Stack space="2">
                <SplitRow>
                  <FieldLabel
                    layout="block"
                    scale="sm"
                    weight="medium"
                    leading="6"
                  >
                    <Trans id="scu3wk" /* Model */ />
                  </FieldLabel>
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
                  <Stack
                    layout="block"
                    textSize="sm"
                    weight="medium"
                    leading="6"
                  >
                    <Trans id="MfdckZ" /* Initial System Instruction */ />{" "}
                    <LinkButton
                      data-element-id="model-settings-system-instruction-reset-button"
                      onClick={() => setSystemMessage2(defaultSystemPrompt)}
                      scale="xs"
                    >
                      (<Trans id="L-rMC9" /* Reset to default */ />)
                    </LinkButton>
                  </Stack>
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
                <TextAreaField
                  data-element-id="new-system-instruction"
                  placeholder={i18n._({
                    id: "rHUldn" /* You are a helpful AI assistant. */,
                  })}
                  variant="ringed"
                  scale="selectCompact"
                  layout="borderless"
                  rounded="md"
                  fill="zincDeepDark"
                  mt="2"
                  disabledTone="gray"
                  className="dark:ring-gray-500 dark:focus:ring-blue-500"
                  value={systemMessage2}
                  rows={3}
                  onChange={(event) => setSystemMessage2(event.target.value)}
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
              enabled={enabled}
              setEnabled={setEnabled}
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
            <ActionButton
              data-element-id="save-model-settings-button"
              onClick={() => {
                handleUpdateModelParameters();
                setOpen(false);
              }}
              gap="space1"
              transition="colors"
              wrap="nowrap"
              disabledCursor
            >
              <CheckIcon className="w-4 h-4" />
              <span>
                <Trans id="5zTU9p" /* Apply for current chat */ />
              </span>
            </ActionButton>
            <Button
              data-element-id="model-settings-cancel-button"
              onClick={() => {
                setModel2(model2);
                setSystemMessage2(systemMessage);
                setModelParameters(modelParameters);
                setEnabled(streaming);
                setOpen(false);
              }}
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="space1"
              focusRing
              transition="colors"
              scale="sm"
              padding="md"
              wrap="nowrap"
              border
              disabledCursor
              tone="grayInk"
              line="transparent"
              focusRingColor="blue"
              disabledFill="gray"
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </Button>
          </CenteredActions>
        </ResponsiveGrid>
      </ContainerBox>
    </AppDialog>
  );
}
