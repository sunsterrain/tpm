import { Field } from "../../../shared/ui/Field.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.jsx";
import { Trans } from "@lingui/react";
import { modelInputClasses } from "../modelsHelpers.ts";
import { v4 as uuidv4 } from "uuid";
import { SecretInput } from "../../../shared/ui/SecretInput.jsx";

export function AuthHeaderFields({
  getExamplePlaceholder,
  authHeaderRows,
  setAuthHeaderRows,
  locked,
}) {
  return (
    <ResponsiveGrid
      columns={{
        base: 1,
        md: 2,
      }}
      gap={4}
    >
      <div>
        <ModelFieldLabel>
          <Trans id="F6Go3M" /* Header Key */ />
        </ModelFieldLabel>
        <Field
          dir="ltr"
          data-element-id="custom-model-auth-header-key-input"
          type="text"
          placeholder={getExamplePlaceholder("Authorization")}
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
          value={authHeaderRows[0]?.key || ""}
          onChange={(event) => {
            const updatedRows = [...authHeaderRows];
            if (updatedRows[0]) {
              updatedRows[0] = {
                ...updatedRows[0],
                key: event.target.value,
              };
            } else {
              updatedRows[0] = {
                id: uuidv4(),
                key: event.target.value,
                value: "",
              };
            }
            setAuthHeaderRows(updatedRows);
          }}
          disabled={locked}
        />
      </div>
      <div>
        <ModelFieldLabel>
          <Trans id="BCL8Ot" /* Header Value */ />
        </ModelFieldLabel>
        <SecretInput
          data-element-id="custom-model-auth-header-value-input"
          placeholder={getExamplePlaceholder("Bearer sk-...")}
          className={modelInputClasses}
          value={authHeaderRows[0]?.value}
          onChange={(event) => {
            const updatedRows = [...authHeaderRows];
            if (updatedRows[0]) {
              updatedRows[0] = {
                ...updatedRows[0],
                value: event,
              };
            } else {
              updatedRows[0] = {
                id: uuidv4(),
                key: "Authorization",
                value: event,
              };
            }
            setAuthHeaderRows(updatedRows);
          }}
          disabled={locked}
        />
      </div>
    </ResponsiveGrid>
  );
}
