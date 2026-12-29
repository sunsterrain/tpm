import { Field } from "../../shared/ui/Field.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { addSelectedModels } from "./customModel/addSelectedModels.ts";
import { renderModelCapabilityCheckbox } from "./customModel/renderModelCapabilityCheckbox.tsx";
import { CustomModelHeader } from "./customModel/CustomModelHeader.tsx";
import { CustomModelManualForm } from "./customModel/CustomModelManualForm.tsx";
import { getModelEditorOptions } from "./customModel/getModelEditorOptions.ts";
import { useCustomModelForm as useCustomModelForm } from "./customModel/useCustomModelForm.ts";
import { ModelFieldLabel } from "./ui/ModelFieldLabel.tsx";
import { FieldAffix } from "./ui/FieldAffix.tsx";
import { CustomModelActions, CustomModelRequestNote } from "./CustomModelEditorElements.tsx";
import type { Model, CustomModel } from "../../shared/types";
import type { MouseEvent, ReactNode } from "react";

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
  const { i18n, _ } = useLingui();
  const formatExample = (example: string) =>
    _({
      id: "xTs9ek" /* e.g., {example} */,
      values: {
        example,
      },
    });
  const { items, parameterDefinitions } = getModelEditorOptions({
    _,
  });
  const [locked, setLocked] = useState(false);
  const [isIconLoading, setIsIconLoading] = useState(false);
  const form = useCustomModelForm({
    _,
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
      <Stack position="relative">
        <FieldAffix ps="3" insetTo="start">
          <Text tone="captionGray">$</Text>
        </FieldAffix>
        <Field
          data-element-id="custom-model-pricing-input"
          data-element-key={id}
          type="text"
          placeholder="0.00"
          variant="inset"
          rounded="xl"
          padding="x4"
          fullWidth
          text="sm"
          borderless
          h="11"
          focusRing="2"
          disabledCursor="default"
          placeholderOpacity="50"
          minWidth="80px"
          className="!ps-7 !pe-[112px]"
          autoComplete="off"
          value={modelPricingEntry[id as keyof typeof modelPricingEntry]}
          onChange={(event) =>
            setModelPricingEntry((previousRecord: any) => ({
              ...previousRecord,
              [id as string]: event.target.value,
            }))
          }
          disabled={locked}
        />
        <FieldAffix pe="3" insetTo="end">
          <Text tone="captionGray" scale="xs">
            <Trans id="Ks7fJG" /* / 1M tokens */ />
          </Text>
        </FieldAffix>
      </Stack>
    </div>
  );
  const renderCapabilityCheckbox = (...args: any) =>
    (renderModelCapabilityCheckbox as any)(
      {
        _,
        capabilitiesAutoCheck,
        locked,
        testResponse,
      },
      ...args,
    );
  return (
    <Stack position="relative">
      <CustomModelHeader _={_} form={form} items={items} locked={locked} />
      <CustomModelManualForm
        renderCapabilityCheckbox={renderCapabilityCheckbox}
        _={_}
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
        <CustomModelRequestNote>
          <Trans
            id="lY4_S_" /* Requests to the endpoint are sent directly from the browser. Make sure your endpoint is co... */
          />
        </CustomModelRequestNote>
      ) : null}
      <CustomModelActions ref={divRef}>
        {errorMessage ? (
          <Paragraph scale="sm" tone="danger">
            {errorMessage}
          </Paragraph>
        ) : null}
        <Row alignSelf="end" gap="2">
          <ThemedButton
            data-element-id="custom-model-cancel-button"
            theme="transparent"
            onClick={onClose}
            disabled={locked || loading}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </ThemedButton>
          {entryMethodID === "import-openrouter" ? (
            <ThemedButton
              loading={isAddingModels || loading}
              data-element-id="custom-model-openrouter-import-button"
              onClick={importSelectedModels}
              disabled={isAddingModels || loading || selectedOrModels.length === 0}
            >
              <Trans
                id="zB_DkZ"
                /* Import {0} models */ values={{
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
                <Trans id="NH0rQn" /* Confirm & Proceed */ />
              ) : (
                <Trans id="S7g7Xb" /* Test & Save */ />
              )}
            </ThemedButton>
          )}
        </Row>
      </CustomModelActions>
    </Stack>
  );
}
