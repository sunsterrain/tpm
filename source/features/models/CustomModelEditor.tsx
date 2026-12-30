import { type ComponentProps, type MouseEvent, useState } from "react";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";

import { addSelectedModels } from "./customModel/addSelectedModels.ts";
import { CustomModelHeader } from "./customModel/CustomModelHeader.tsx";
import { CustomModelManualForm } from "./customModel/CustomModelManualForm.tsx";
import { getModelEditorOptions } from "./customModel/getModelEditorOptions.ts";
import { useCustomModelForm } from "./customModel/useCustomModelForm.ts";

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
    testResponse,
    selectedOrModels,
    setIsAddingModels,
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
  return (
    <div className="relative">
      <CustomModelHeader translate={translate} form={form} items={items} locked={locked} />
      <CustomModelManualForm
        translate={translate}
        formatExample={formatExample}
        form={form}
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
                <Trans id="Confirm & Proceed" />
              ) : (
                <Trans id="Test & Save" />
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
