import type { Translate } from "../../../shared/types";
import { Field } from "../../../shared/ui/Field.tsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";
import { Trans } from "@lingui/react";
import { v4 as uuidv4 } from "uuid";
import type { Dispatch, SetStateAction } from "react";

interface AuthenticationTypeFieldProps {
  authType: string;
  setAuthType: Dispatch<SetStateAction<string>>;
  setAuthHeaderRows: (updatedRows: { id: string; key: string; value: string }[]) => void;
  locked: boolean;
  translate: Translate;
}

export function AuthenticationTypeField({
  authType,
  setAuthType,
  setAuthHeaderRows,
  locked,
  translate,
}: AuthenticationTypeFieldProps) {
  return (
    <div>
      <ModelFieldLabel>
        <Trans id="Authentication Type" />
      </ModelFieldLabel>
      <Field
        as="select"
        data-element-id="custom-model-auth-type-select"
        variant="inset"
        className="rounded-xl px-4 w-full text-sm border-none h-11 focus:ring-2 disabled:cursor-default placeholder:opacity-50"
        value={authType}
        onChange={(event) => {
          const inputValue = event.target.value;
          setAuthType(inputValue);
          if (inputValue === "api-key-header") {
            setAuthHeaderRows([
              {
                id: uuidv4(),
                key: "Authorization",
                value: "",
              },
            ]);
          } else if (inputValue === "aws-credentials") {
            setAuthHeaderRows([
              {
                id: uuidv4(),
                key: "awsAccessKey",
                value: "",
              },
              {
                id: uuidv4(),
                key: "awsSecretKey",
                value: "",
              },
              {
                id: uuidv4(),
                key: "awsRegion",
                value: "",
              },
            ]);
          }
        }}
        disabled={locked}
      >
        <option value="no-auth">{translate("No authentication")}</option>
        <option value="api-key-header">{translate("API Key via HTTP Header")}</option>
        <option value="aws-credentials">{translate("AWS Credentials")}</option>
      </Field>
    </div>
  );
}
