import type { Translate } from "../../../shared/types";
import type { ReactNode } from "react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { CustomModelEditorStack } from "./CustomModelEditorStack.tsx";
import { CustomModelBasicFields } from "./CustomModelBasicFields.tsx";
import { OpenRouterApiKeyStep } from "./OpenRouterApiKeyStep.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { useCustomModelForm } from "./useCustomModelForm.ts";
import type { Dispatch, SetStateAction } from "react";

function CustomModelJsonText(props: FieldProps) {
  return (
    <TextAreaField
      variant="soft10"
      layout="filledInset"
      rounded="xl"
      fullWidth
      text="sm"
      leading="6"
      block
      mono
      className="p-4 placeholder:opacity-50"
      {...props}
    />
  );
}

interface CustomModelManualFormProps {
  form: ReturnType<typeof useCustomModelForm>;
  renderCapabilityCheckbox: (args: any[] | Record<string, any>) => ReactNode;
  _: Translate;
  formatExample: (example: string) => void;
  renderCostField: (value: { id: string; label: string }) => ReactNode;
  isIconLoading: boolean;
  parameterDefinitions: { id: string; title: string; description: string }[];
  locked: boolean;
  setIsIconLoading: Dispatch<SetStateAction<boolean>>;
  showClaudeBedrockOption: boolean;
  showDescriptionInput: boolean | undefined;
  showIconInput: boolean;
  showProxyOptions: boolean;
  uploadIconAsPublic: boolean;
}

export function CustomModelManualForm({
  form,
  renderCapabilityCheckbox,
  _,
  formatExample,
  renderCostField,
  isIconLoading,
  parameterDefinitions,
  locked,
  setIsIconLoading,
  showClaudeBedrockOption,
  showDescriptionInput,
  showIconInput,
  showProxyOptions,
  uploadIconAsPublic,
}: CustomModelManualFormProps) {
  const {
    handleSaveCustomModel: submitCustomModel,
    testOrSaveCustomModel,
    tabList,
    importOpenRouterModels,
    isDisabled,
    models,
    selectedOrModels,
    setSelectedOrModels,
    setSelectedTabID,
    setJsonText,
    setOpenRouterAPIKey,
    entryMethodID,
    selectedTabID,
    jsonText,
    openRouterAPIKey,
  } = form;

  return (
    <Stack pt="2">
      {entryMethodID === "input-manually" ? (
        <form
          data-element-id="custom-model-manual-form"
          id="manual-form"
          onSubmit={(event) => {
            event.preventDefault();
            testOrSaveCustomModel();
          }}
        >
          <CustomModelBasicFields
            _={_}
            formatExample={formatExample}
            form={form}
            isIconLoading={isIconLoading}
            locked={locked}
            setIsIconLoading={setIsIconLoading}
            showDescriptionInput={showDescriptionInput}
            showIconInput={showIconInput}
            uploadIconAsPublic={uploadIconAsPublic}
          />
          <Box line="slateGlassStrong" mt="4" borderBottom>
            <TabBar
              data-element-id="custom-model-section-tab-list"
              tabList={tabList}
              selectedTab={tabList.find((item) => item!.id === selectedTabID)}
              setSelectedTab={(selectedTab: any) => setSelectedTabID(selectedTab.id)}
              disabled={locked}
              className="border-none -mb-0.5"
            />
          </Box>
          <CustomModelEditorStack
            renderCapabilityCheckbox={renderCapabilityCheckbox}
            _={_}
            getExamplePlaceholder={formatExample}
            renderCostField={renderCostField}
            form={form}
            parameterDefinitions={parameterDefinitions}
            locked={locked}
            showClaudeBedrockOption={showClaudeBedrockOption}
            showProxyOptions={showProxyOptions}
          />
        </form>
      ) : null}
      {entryMethodID === "import-json" ? (
        <form
          data-element-id="custom-model-import-json-form"
          id="manual-form"
          onSubmit={(event) => {
            event.preventDefault();
            submitCustomModel();
          }}
        >
          <Stack space="4">
            <CustomModelJsonText
              dir="ltr"
              data-element-id="custom-model-json-textarea"
              value={jsonText}
              onChange={(event) => setJsonText(event.target.value)}
              name="json-file"
              id="json-file"
              placeholder={_({
                id: "rcutoA" /* Enter your JSON content here */,
              })}
              rows={14}
            />
          </Stack>
        </form>
      ) : null}
      {entryMethodID === "import-openrouter" ? (
        <OpenRouterApiKeyStep
          _={_}
          importOpenRouterModels={importOpenRouterModels}
          isDisabled={isDisabled}
          models={models}
          selectedOrModels={selectedOrModels}
          setSelectedOrModels={setSelectedOrModels}
          setOpenRouterAPIKey={setOpenRouterAPIKey}
          openRouterAPIKey={openRouterAPIKey}
        />
      ) : null}
    </Stack>
  );
}
