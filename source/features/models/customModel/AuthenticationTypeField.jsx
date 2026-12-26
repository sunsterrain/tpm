import { ModelFieldLabel } from "../ui/ModelFieldLabel.jsx";
import { Trans } from "@lingui/react";
import { modelInputClasses } from "../modelsHelpers.ts";
import { v4 as uuidv4 } from "uuid";

export function AuthenticationTypeField({ authType, setAuthType, setAuthHeaderRows, locked, _ }) {
  return (
    <div>
      <ModelFieldLabel>
        <Trans id="K8IGKf" /* Authentication Type */ />
      </ModelFieldLabel>
      <select
        data-element-id="custom-model-auth-type-select"
        className={modelInputClasses}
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
        <option value="no-auth">
          {_({
            id: "TL52aU" /* No authentication */,
          })}
        </option>
        <option value="api-key-header">
          {_({
            id: "X9UlCG" /* API Key via HTTP Header */,
          })}
        </option>
        <option value="aws-credentials">
          {_({
            id: "McONsA" /* AWS Credentials */,
          })}
        </option>
      </select>
    </div>
  );
}
