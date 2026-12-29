import { type ComponentProps, type MouseEvent, type ReactNode, useState } from "react";

import { Field } from "../../shared/ui/Field.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";

import { addSelectedModels } from "./customModel/addSelectedModels.ts";
import { renderModelCapabilityCheckbox } from "./customModel/renderModelCapabilityCheckbox.tsx";
import { CustomModelHeader } from "./customModel/CustomModelHeader.tsx";
import { CustomModelManualForm } from "./customModel/CustomModelManualForm.tsx";
import { getModelEditorOptions } from "./customModel/getModelEditorOptions.ts";
import { useCustomModelForm as useCustomModelForm } from "./customModel/useCustomModelForm.ts";
import { ModelFieldLabel } from "./ui/ModelFieldLabel.tsx";
import { FieldAffix } from "./ui/FieldAffix.tsx";

import type { Model, CustomModel } from "../../shared/types";

interface CustomModelEditorProps {
  onClose: (args: any[] | MouseEvent<any>) => void;
  customModel?: Model;
  onAdd?: (event: any[]) => void;
  onUpdate?: (event: any[]) => void;
  error?: any;
  loading?: boolean;
  showIconInput: boolean;
  showDescriptionInput?: boolean;
  showBrowserRequestMessage?: boolean;
  runTestFromServer?: () => any;
  showPricingInput: boolean;
  showClaudeBedrockOption?: boolean;
  showProxyOptions?: boolean;
  uploadIconAsPublic?: any;
  links?: any;
}

export function CustomModelEditor({
  onClose,
  customModel,
  onAdd,
  onUpdate,
  error,
  loading,
  showIconInput,
  showDescriptionInput,
  showBrowserRequestMessage,
  runTestFromServer,
  showPricingInput,
  showClaudeBedrockOption = true,
  showProxyOptions = true,
  uploadIconAsPublic,
}: CustomModelEditorProps) {
  const { i18n, _: translate } = useLingui();
  const formatExample = (example: string) =>
    translate("e.g., {example}", {
      example,
    });
  const { items, parameterDefinitions } = getModelEditorOptions({
    translate,
  });
  const [locked, setLocked] = useState(false);
  const [isIconLoading, setIsIconLoading] = useState(false);
  const form = useCustomModelForm({
    translate,
    customModel: customModel as CustomModel | undefined,
    error,
    i18n,
    items,
    onAdd: onAdd as any,
    onClose,
    onUpdate: onUpdate as any,
    runTestFromServer: runTestFromServer as any,
    setLocked,
    showPricingInput: showPricingInput as any,
    showProxyOptions,
  });
  const {
    divRef,
    capabilitiesAutoCheck,
    isAddingModels,
    modelPricingEntry,
    testResponse,
    selectedOrModels,
    setIsAddingModels,
    setModelPricingEntry,
    setErrorMessage,
    entryMethodID,
    errorMessage,
    openRouterAPIKey,
  } = form;
  const importSelectedModels = () =>
    addSelectedModels({
      i18n,
      onAdd: onAdd as any,
      onClose,
      selectedOrModels,
      setIsAddingModels,
      setErrorMessage,
      showPricingInput,
      openRouterAPIKey,
    });
  const renderCostField = ({ id, label }: { id?: string; label?: ReactNode }) => (
    <div>
      <ModelFieldLabel>{label}</ModelFieldLabel>
      <div className="relative">
        <FieldAffix className="ps-3 start-0">
          <span className="text-gray-500">$</span>
        </FieldAffix>
        <Field
          data-element-id="custom-model-pricing-input"
          data-element-key={id}
          type="text"
          placeholder="0.00"
          variant="inset"
          className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50 min-w-[80px] !ps-7 !pe-[112px]"
          autoComplete="off"
          value={modelPricingEntry[id as keyof typeof modelPricingEntry]}
          onChange={(event) =>
            setModelPricingEntry((previousRecord) => ({
              ...previousRecord,
              [id as string]: event.target.value,
            }))
          }
          disabled={locked}
        />
        <FieldAffix className="pe-3 end-0">
          <span className="text-gray-500 text-xs">
            <Trans id="/ 1M tokens" />
          </span>
        </FieldAffix>
      </div>
    </div>
  );
  const renderCapabilityCheckbox = (...args: any) =>
    (renderModelCapabilityCheckbox as any)(
      {
        translate,
        capabilitiesAutoCheck,
        locked,
        testResponse,
      },
      ...args,
    );
  return (
    <div className="relative">
      <CustomModelHeader translate={translate} form={form} items={items} locked={locked} />
      <CustomModelManualForm
        renderCapabilityCheckbox={renderCapabilityCheckbox}
        translate={translate}
        formatExample={formatExample}
        form={form}
        renderCostField={renderCostField}
        isIconLoading={isIconLoading}
        parameterDefinitions={parameterDefinitions}
        locked={locked}
        setIsIconLoading={setIsIconLoading}
        showClaudeBedrockOption={showClaudeBedrockOption}
        showDescriptionInput={showDescriptionInput}
        showIconInput={showIconInput}
        showProxyOptions={showProxyOptions}
        uploadIconAsPublic={uploadIconAsPublic}
      />
      {showBrowserRequestMessage ? (
        <p className="mt-3 text-sm text-blue-700 dark:text-blue-300">
          <Trans id="Requests to the endpoint are sent directly from the browser. Make sure your endpoint is configurated correctly to avoid CORS related issues." />
        </p>
      ) : null}
      <CustomModelActions ref={divRef}>
        {errorMessage ? (
          <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
        ) : null}
        <div className="flex items-center self-end gap-2">
          <ThemedButton
            data-element-id="custom-model-cancel-button"
            theme="transparent"
            onClick={onClose}
            disabled={locked || loading}
          >
            <Trans id="Cancel" />
          </ThemedButton>
          {entryMethodID === "import-openrouter" ? (
            <ThemedButton
              loading={isAddingModels || loading}
              data-element-id="custom-model-openrouter-import-button"
              onClick={importSelectedModels}
              disabled={isAddingModels || loading || selectedOrModels.length === 0}
            >
              <Trans
                id="{0, plural, one {Import # model} other {Import # models}}"
                values={{
                  0: selectedOrModels.length,
                }}
              />
            </ThemedButton>
          ) : (
            <ThemedButton
              loading={locked || loading || isIconLoading}
              data-element-id="custom-model-save-button"
              type="submit"
              form="manual-form"
              disabled={locked || loading || isIconLoading}
            >
              {entryMethodID === "input-manually" &&
              capabilitiesAutoCheck &&
              testResponse.status === "completed" ? (
                <Trans id={"Confirm & Proceed"} />
              ) : (
                <Trans id={"Test & Save"} />
              )}
            </ThemedButton>
          )}
        </div>
      </CustomModelActions>
    </div>
  );
}

function CustomModelActions(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col border-gray-200 dark:border-gray-700 bg-white dark:bg-zinc-900 gap-3 sticky mt-4 pb-1 pt-4 px-1 border-t flex-wrap z-10 bottom-0 -mx-1"
      {...props}
    />
  );
}
