import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import * as React from "react";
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
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { YellowNoticeColumn } from "../components/common/YellowNoticeColumn.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Button } from "../components/ui/Button.jsx";
import { TextLink } from "../components/ui/TextLink.jsx";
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
  let model2 = modelInfo?.id,
    [modelParameters2, setModelParameters2] = React.useState(modelParameters),
    [model, setModel2] = React.useState(model2),
    [value, setValue] = React.useState(systemMessage),
    [enabled, setEnabled] = React.useState(streaming),
    [_, callback] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    chatRuntimeContext = useChatRuntimeContext(),
    { links } = chatRuntimeContext.serverHostConfig || {},
    { installedModels } = InstalledModelsHook(),
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "modelParametersSettings",
      chatRuntimeContext.serverHostConfig?.chatFeatures,
    );
  React.useEffect(() => {
    if (model2 !== undefined) {
      setModel2(model2);
      setValue(systemMessage);
      setModelParameters2(modelParameters);
      setEnabled(streaming);
    }
  }, [systemMessage, model2, modelParameters, streaming]);
  let callback2 = () => {
    callback("");
    setModel?.(model);
    onUpdateModelParameters?.(modelParameters2);
    setStreaming?.(enabled);
    setSystemMessage?.(value);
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
              <Text
                as="h2"
                data-element-id="model-settings-modal-title"
                layout="center"
                scale="xl"
                weight="semibold"
              >
                <span>
                  <Trans id="VdtyvK" />
                </span>
              </Text>
              <Stack
                layout="row"
                align="center"
                justify="center"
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
                <Trans id="P-2e0U" />
              </Stack>
            </div>
          ) : null}
          <Stack space="4" mt="4">
            {isMultiModelMode ? (
              <div className="border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl">
                <Stack layout="row" align="center" gap="2">
                  <InfoCircleIcon
                    className="h-5 w-5 text-yellow-500 shrink-0"
                    aria-hidden="true"
                  />
                  <YellowNoticeColumn>
                    <p>
                      <Trans id="5qctn8" />
                    </p>
                  </YellowNoticeColumn>
                </Stack>
              </div>
            ) : null}
            {allowChangeModel ? (
              <Stack space="2">
                <Stack layout="row" align="center" justify="between">
                  <FieldLabel
                    layout="block"
                    scale="sm"
                    weight="medium"
                    leading="6"
                  >
                    <Trans id="scu3wk" />
                  </FieldLabel>
                </Stack>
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
                <Stack layout="row" align="center" justify="between">
                  <div className="block text-sm font-medium leading-6">
                    <Trans id="MfdckZ" />{" "}
                    <Button
                      data-element-id="model-settings-system-instruction-reset-button"
                      onClick={() => setValue(defaultSystemPrompt)}
                      variant="link"
                      scale="xs"
                    >
                      (<Trans id="L-rMC9" />)
                    </Button>
                  </div>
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
                    <Trans id="zwWKhA" />
                    {" →"}
                  </TextLink>
                </Stack>
                <textarea
                  data-element-id="new-system-instruction"
                  placeholder={i18n._({
                    id: "rHUldn",
                  })}
                  className="mt-2 block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white disabled:text-gray-500"
                  value={value}
                  rows={3}
                  onChange={(event) => setValue(event.target.value)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      (event.metaKey || event.ctrlKey)
                    ) {
                      callback2();
                      setOpen(false);
                    }
                  }}
                />
              </div>
            ) : null}
            <LabeledToggleSwitch
              data-element-id="model-settings-streaming-toggle"
              label={i18n._({
                id: "c7CCr7",
              })}
              description={i18n._({
                id: "bW1s55",
              })}
              enabled={enabled}
              setEnabled={setEnabled}
            />
            {isChatFeatureEnabledResult ? (
              <div>
                <Button
                  data-element-id="model-settings-advanced-toggle-button"
                  onClick={() => setFlag((previousFlag) => !previousFlag)}
                  variant="link"
                  weight="semibold"
                  cursor="pointer"
                >
                  {flag ? "⏷" : "⏵"} <Trans id="mGLgVd" />
                </Button>
                {flag ? (
                  <Stack mt="2">
                    <ModelParametersEditor
                      modelParameters={modelParameters2}
                      onPatchModelParameters={(event) =>
                        setModelParameters2((previousModelParameters2) => ({
                          ...previousModelParameters2,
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
            <Stack className="text-red-500" textSize="sm" mt="2">
              {_}
            </Stack>
          ) : null}
          <Stack
            textAlign="center"
            layout="row"
            align="center"
            justify="center"
            gap="2"
          >
            <Button
              data-element-id="save-model-settings-button"
              onClick={() => {
                callback2();
                setOpen(false);
              }}
              variant="primary"
              rounded="md"
              weight="medium"
              layout="inlineRow"
              gap="space1"
              focusRing
              transition="colors"
              scale="sm"
              padding="md"
              wrap="nowrap"
              disabledCursor
            >
              <CheckIcon className="w-4 h-4" />
              <span>
                <Trans id="5zTU9p" />
              </span>
            </Button>
            <Button
              data-element-id="model-settings-cancel-button"
              onClick={() => {
                setModel2(model2);
                setValue(systemMessage);
                setModelParameters2(modelParameters);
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
              className="border-transparent text-gray-800 focus:ring-blue-500 disabled:bg-gray-400 dark:text-gray-200"
            >
              <Trans id="dEgA5A" />
            </Button>
          </Stack>
        </ResponsiveGrid>
      </ContainerBox>
    </AppDialog>
  );
}
