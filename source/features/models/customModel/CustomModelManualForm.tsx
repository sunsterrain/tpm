import type { Translate } from "../../../shared/types";
import type { ReactNode, Dispatch, SetStateAction } from "react";

import { TabBar } from "../../../shared/ui/TabBar.tsx";
import { CustomModelEditorStack } from "./CustomModelEditorStack.tsx";
import { CustomModelBasicFields } from "./CustomModelBasicFields.tsx";
import { OpenRouterApiKeyStep } from "./OpenRouterApiKeyStep.tsx";

import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../../shared/ui/Field.tsx";
import type { useCustomModelForm } from "./useCustomModelForm.ts";

function CustomModelJsonText(props: FieldProps) {
  return (
    <TextAreaField
      variant="soft10"
      layout="filledInset"
      className="rounded-xl w-full text-sm leading-6 block font-mono p-4 placeholder:opacity-50"
      {...props}
    />
  );
}

interface CustomModelManualFormProps {
  form: ReturnType<typeof useCustomModelForm>;
  renderCapabilityCheckbox: (args: any[] | Record<string, any>) => ReactNode;
  translate: Translate;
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
  translate,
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
    <div className="pt-2">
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
            translate={translate}
            formatExample={formatExample}
            form={form}
            isIconLoading={isIconLoading}
            locked={locked}
            setIsIconLoading={setIsIconLoading}
            showDescriptionInput={showDescriptionInput}
            showIconInput={showIconInput}
            uploadIconAsPublic={uploadIconAsPublic}
          />
          <div className="border-slate-200 dark:border-white/20 mt-4 border-b">
            <TabBar
              data-element-id="custom-model-section-tab-list"
              tabList={tabList}
              selectedTab={tabList.find((item) => item!.id === selectedTabID)}
              setSelectedTab={(selectedTab: any) => setSelectedTabID(selectedTab.id)}
              disabled={locked}
              className="border-none -mb-0.5"
            />
          </div>
          <CustomModelEditorStack
            renderCapabilityCheckbox={renderCapabilityCheckbox}
            translate={translate}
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
          <div className="space-y-4">
            <CustomModelJsonText
              dir="ltr"
              data-element-id="custom-model-json-textarea"
              value={jsonText}
              onChange={(event) => setJsonText(event.target.value)}
              name="json-file"
              id="json-file"
              placeholder={translate("Enter your JSON content here")}
              rows={14}
            />
          </div>
        </form>
      ) : null}
      {entryMethodID === "import-openrouter" ? (
        <OpenRouterApiKeyStep
          translate={translate}
          importOpenRouterModels={importOpenRouterModels}
          isDisabled={isDisabled}
          models={models}
          selectedOrModels={selectedOrModels}
          setSelectedOrModels={setSelectedOrModels}
          setOpenRouterAPIKey={setOpenRouterAPIKey}
          openRouterAPIKey={openRouterAPIKey}
        />
      ) : null}
    </div>
  );
}
