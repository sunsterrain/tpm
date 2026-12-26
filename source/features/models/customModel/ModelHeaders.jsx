import { Field } from "../../../shared/ui/Field.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { GatewayOptionsField } from "./GatewayOptionsField.jsx";

import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { SecretInput } from "../../../shared/ui/SecretInput.jsx";
import { modelInputClasses, customParamTypeOptions } from "../modelsHelpers.ts";
import { v4 as uuidv4 } from "uuid";
import { CloseBoldIcon, PlusSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";

import { ModelSectionHeading } from "../ui/ModelSectionHeading.jsx";

import { AddParameterButton } from "../ui/AddParameterButton.jsx";
import { HeaderFieldGrid } from "./HeaderFieldGrid.jsx";

function DeleteRowButton({ elementId, onConfirmed }) {
  return (
    <ConfirmationButton
      data-element-id={elementId}
      layout="inlineCenter"
      hoverFill="danger"
      rounded="xl"
      weight="semibold"
      transition="colors"
      scale="xs"
      tone="grayFaint"
      h="11"
      w="11"
      hoverTone="danger"
      className="flex-shrink-0"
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

function ModelTextInput({ elementId, span, placeholder, value, onValueChange, disabled }) {
  return (
    <input
      dir="ltr"
      data-element-id={elementId}
      type="text"
      placeholder={placeholder}
      className={joinClassNames(modelInputClasses, inputSpans[span])}
      autoComplete="off"
      disabled={disabled}
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
    />
  );
}

export function ModelHeaders({
  headerRows,
  _,
  locked,
  setHeaderRows,
  bodyRows,
  setBodyRows,
  showProxyOptions,
  usesTypingMindProxy,
  setUsesTypingMindProxy,
  proxyExpiryHours,
  setProxyExpiryHours,
}) {
  // Edits change the row object itself and hand React a new list, as the original did.
  const updateHeaderRow = (index, changes) => {
    const updatedRows = [...headerRows];
    Object.assign(updatedRows[index], changes);
    setHeaderRows(updatedRows);
  };
  const removeHeaderRow = (index) => {
    const updatedRows = [...headerRows];
    updatedRows.splice(index, 1);
    setHeaderRows(updatedRows);
  };
  const updateBodyRow = (index, changes) => {
    const updatedRows = [...bodyRows];
    Object.assign(updatedRows[index], changes);
    setBodyRows(updatedRows);
  };
  const removeBodyRow = (index) => {
    const updatedRows = [...bodyRows];
    updatedRows.splice(index, 1);
    setBodyRows(updatedRows);
  };

  return (
    <Stack space="6">
      <section>
        <Row gap="2">
          <ModelSectionHeading>
            <Trans id="GnfGTT" /* Custom Headers */ />
          </ModelSectionHeading>
        </Row>
        <Stack mt="3" space="2">
          {headerRows.map((headerRow, index) => (
            <ResponsiveGrid
              data-element-id="custom-model-header-item"
              data-element-key={headerRow.id}
              columns="[1fr_1fr_auto]"
              gap={2}
              align="center"
              key={headerRow.id || index}
            >
              <ModelTextInput
                elementId="custom-model-header-key-input"
                span="key"
                placeholder={_({
                  id: "F6Go3M" /* Header Key */,
                })}
                disabled={locked}
                value={headerRow.key}
                onValueChange={(key) => updateHeaderRow(index, { key })}
              />
              <Box spanCols="3" spanColsSm="1" order="last" className="sm:-order-none">
                <SecretInput
                  data-element-id="custom-model-header-value-input"
                  type="text"
                  placeholder={_({
                    id: "BCL8Ot" /* Header Value */,
                  })}
                  className={modelInputClasses}
                  disabled={locked}
                  value={headerRow.value}
                  onChange={(value) => updateHeaderRow(index, { value })}
                />
              </Box>
              <DeleteRowButton
                elementId="custom-model-header-delete-button"
                onConfirmed={() => removeHeaderRow(index)}
              />
            </ResponsiveGrid>
          ))}
          <AddParameterButton
            data-element-id="custom-model-header-add-button"
            type="button"
            onClick={() =>
              setHeaderRows((items) => [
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
            <Trans id="IFU7Nm" /* Add header */ />
          </AddParameterButton>
        </Stack>
      </section>
      <section>
        <ModelSectionHeading>
          <Trans id="pC7150" /* Custom Body Params */ />
        </ModelSectionHeading>
        <Stack mt="3" space="2">
          {bodyRows.map((bodyRow, index) => (
            <ResponsiveGrid
              data-element-id="custom-model-body-param-item"
              data-element-key={bodyRow.id}
              columns="[1fr_1fr_auto]"
              gap={2}
              align="center"
              key={bodyRow.id}
            >
              <HeaderFieldGrid>
                <Field
                  as="select"
                  data-element-id="custom-model-body-param-type-select"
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
                  placeholder={_({
                    id: "8B-pY5" /* Property */,
                  })}
                  disabled={locked}
                  value={bodyRow.key}
                  onValueChange={(key) => updateBodyRow(index, { key })}
                />
              </HeaderFieldGrid>
              <ModelTextInput
                elementId="custom-model-body-param-value-input"
                span="value"
                placeholder={_({
                  id: "i-CFi4" /* Property Value */,
                })}
                disabled={locked}
                value={bodyRow.value}
                onValueChange={(value) => updateBodyRow(index, { value })}
              />
              <DeleteRowButton
                elementId="custom-model-body-param-delete-button"
                onConfirmed={() => removeBodyRow(index)}
              />
            </ResponsiveGrid>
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
            <Trans id="2tuwGz" /* Add parameter */ />
          </AddParameterButton>
        </Stack>
      </section>
      {showProxyOptions ? (
        <GatewayOptionsField
          usesTypingMindProxy={usesTypingMindProxy}
          setUsesTypingMindProxy={setUsesTypingMindProxy}
          _={_}
          proxyExpiryHours={proxyExpiryHours}
          setProxyExpiryHours={setProxyExpiryHours}
          locked={locked}
        />
      ) : null}
    </Stack>
  );
}
