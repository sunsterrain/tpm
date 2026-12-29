import { Field } from "../../../shared/ui/Field.tsx";

import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";
import { Trans } from "@lingui/react";
import { modelInputClasses } from "../modelsHelpers.ts";
import { v4 as uuidv4 } from "uuid";
import { SecretInput } from "../../../shared/ui/SecretInput.tsx";

interface AuthHeaderFieldsProps {
  getExamplePlaceholder: (example: string) => any;
  authHeaderRows: any[];
  setAuthHeaderRows: (updatedRows: { id: string; key: string; value: string }[]) => void;
  locked: boolean;
}

export function AuthHeaderFields({
  getExamplePlaceholder,
  authHeaderRows,
  setAuthHeaderRows,
  locked,
}: AuthHeaderFieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <ModelFieldLabel>
          <Trans id="Header Key" />
        </ModelFieldLabel>
        <Field
          dir="ltr"
          data-element-id="custom-model-auth-header-key-input"
          type="text"
          placeholder={getExamplePlaceholder("Authorization")}
          variant="inset"
          className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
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
          <Trans id="Header Value" />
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
    </div>
  );
}
