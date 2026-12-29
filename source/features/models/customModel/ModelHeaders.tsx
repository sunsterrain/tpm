import { Field } from "../../../shared/ui/Field.tsx";

import { GatewayOptionsField } from "./GatewayOptionsField.tsx";

import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { SecretInput } from "../../../shared/ui/SecretInput.tsx";
import { modelInputClasses, customParamTypeOptions } from "../modelsHelpers.ts";
import { v4 as uuidv4 } from "uuid";
import { CloseBoldIcon, PlusSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";

import { ModelSectionHeading } from "../ui/ModelSectionHeading.tsx";

import { AddParameterButton } from "../ui/AddParameterButton.tsx";

import type { BodyRow, Translate } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

function DeleteRowButton({
  elementId,
  onConfirmed,
}: {
  elementId: string;
  onConfirmed: () => void;
}) {
  return (
    <ConfirmationButton
      data-element-id={elementId}
      className="inline-flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-semibold transition-colors text-xs text-gray-400 h-11 w-11 hover:text-red-600 flex-shrink-0"
      onConfirmed={onConfirmed}
    >
      <CloseBoldIcon className="h-3.5 w-3.5" />
    </ConfirmationButton>
  );
}

const inputSpans = {
  key: "col-span-2 sm:col-span-1",
  value: "col-span-3 order-last sm:col-span-1 sm:order-none",
};

interface ModelTextInputProps {
  elementId: string;
  span?: "key" | "value";
  placeholder: string;
  value: string;
  onValueChange: (key: string) => void;
  disabled: boolean;
}

function ModelTextInput({
  elementId,
  span,
  placeholder,
  value,
  onValueChange,
  disabled,
}: ModelTextInputProps) {
  return (
    <input
      dir="ltr"
      data-element-id={elementId}
      type="text"
      placeholder={placeholder}
      className={joinClassNames(modelInputClasses, inputSpans[span!])}
      autoComplete="off"
      disabled={disabled}
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
    />
  );
}

interface ModelHeadersProps {
  headerRows: any[];
  translate: Translate;
  locked: boolean;
  setHeaderRows: Dispatch<any>;
  bodyRows: BodyRow[];
  setBodyRows: Dispatch<SetStateAction<BodyRow[]>>;
  showProxyOptions: boolean;
  usesTypingMindProxy: boolean;
  setUsesTypingMindProxy: Dispatch<SetStateAction<boolean>>;
  proxyExpiryHours: number | null;
  setProxyExpiryHours: Dispatch<SetStateAction<number | null>>;
}

export function ModelHeaders({
  headerRows,
  translate,
  locked,
  setHeaderRows,
  bodyRows,
  setBodyRows,
  showProxyOptions,
  usesTypingMindProxy,
  setUsesTypingMindProxy,
  proxyExpiryHours,
  setProxyExpiryHours,
}: ModelHeadersProps) {
  // Edits change the row object itself and hand React a new list, as the original did.
  const updateHeaderRow = (index: number, changes: { key: string } | { value: string }) => {
    const updatedRows = [...headerRows];
    Object.assign(updatedRows[index], changes);
    setHeaderRows(updatedRows);
  };
  const removeHeaderRow = (index: number) => {
    const updatedRows = [...headerRows];
    updatedRows.splice(index, 1);
    setHeaderRows(updatedRows);
  };
  const updateBodyRow = (
    index: number,
    changes: { type: any } | { key: string } | { value: string },
  ) => {
    const updatedRows = [...bodyRows];
    Object.assign(updatedRows[index], changes);
    setBodyRows(updatedRows);
  };
  const removeBodyRow = (index: number) => {
    const updatedRows = [...bodyRows];
    updatedRows.splice(index, 1);
    setBodyRows(updatedRows);
  };

  return (
    <div className="space-y-6">
      <section>
        <div className="flex items-center gap-2">
          <ModelSectionHeading>
            <Trans id="Custom Headers" />
          </ModelSectionHeading>
        </div>
        <div className="mt-3 space-y-2">
          {headerRows.map((headerRow, index) => (
            <div
              data-element-id="custom-model-header-item"
              data-element-key={headerRow.id}
              className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center"
              key={headerRow.id || index}
            >
              <ModelTextInput
                elementId="custom-model-header-key-input"
                span="key"
                placeholder={translate("Header Key")}
                disabled={locked}
                value={headerRow.key}
                onValueChange={(key) => updateHeaderRow(index, { key })}
              />
              <div className="col-span-3 sm:col-span-1 order-last sm:-order-none">
                <SecretInput
                  data-element-id="custom-model-header-value-input"
                  type="text"
                  placeholder={translate("Header Value")}
                  className={modelInputClasses}
                  disabled={locked}
                  value={headerRow.value}
                  onChange={(value) => updateHeaderRow(index, { value })}
                />
              </div>
              <DeleteRowButton
                elementId="custom-model-header-delete-button"
                onConfirmed={() => removeHeaderRow(index)}
              />
            </div>
          ))}
          <AddParameterButton
            data-element-id="custom-model-header-add-button"
            type="button"
            onClick={() =>
              setHeaderRows((items: string[]) => [
                ...items,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                },
              ])
            }
          >
            <PlusSolidIcon className="h-3 w-3" />
            <Trans id="Add header" />
          </AddParameterButton>
        </div>
      </section>
      <section>
        <ModelSectionHeading>
          <Trans id="Custom Body Params" />
        </ModelSectionHeading>
        <div className="mt-3 space-y-2">
          {bodyRows.map((bodyRow: any, index: number) => (
            <div
              data-element-id="custom-model-body-param-item"
              data-element-key={bodyRow.id}
              className="grid grid-cols-[1fr_1fr_auto] gap-2 items-center"
              key={bodyRow.id}
            >
              <div className="grid grid-cols-[120px_1fr] gap-2 col-span-2 sm:col-span-1">
                <Field
                  as="select"
                  data-element-id="custom-model-body-param-type-select"
                  variant="inset"
                  className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
                  value={bodyRow.type}
                  onChange={(event) => updateBodyRow(index, { type: event.target.value })}
                >
                  {customParamTypeOptions.map((customParamTypeOption) => (
                    <option value={customParamTypeOption} key={customParamTypeOption}>
                      {customParamTypeOption}
                    </option>
                  ))}
                </Field>
                <ModelTextInput
                  elementId="custom-model-body-param-key-input"
                  placeholder={translate("Property")}
                  disabled={locked}
                  value={bodyRow.key}
                  onValueChange={(key) => updateBodyRow(index, { key })}
                />
              </div>
              <ModelTextInput
                elementId="custom-model-body-param-value-input"
                span="value"
                placeholder={translate("Property Value")}
                disabled={locked}
                value={bodyRow.value}
                onValueChange={(value) => updateBodyRow(index, { value })}
              />
              <DeleteRowButton
                elementId="custom-model-body-param-delete-button"
                onConfirmed={() => removeBodyRow(index)}
              />
            </div>
          ))}
          <AddParameterButton
            data-element-id="custom-model-body-param-add-button"
            type="button"
            onClick={() =>
              setBodyRows((previousBodyRows) => [
                ...previousBodyRows,
                {
                  id: uuidv4(),
                  key: "",
                  value: "",
                  type: "string",
                },
              ])
            }
          >
            <PlusSolidIcon className="h-3 w-3" />
            <Trans id="Add parameter" />
          </AddParameterButton>
        </div>
      </section>
      {showProxyOptions ? (
        <GatewayOptionsField
          usesTypingMindProxy={usesTypingMindProxy}
          setUsesTypingMindProxy={setUsesTypingMindProxy}
          translate={translate}
          proxyExpiryHours={proxyExpiryHours}
          setProxyExpiryHours={setProxyExpiryHours}
          locked={locked}
        />
      ) : null}
    </div>
  );
}
