import type { ReactNode } from "react";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { Trans } from "@lingui/react";
import { JsonTextField } from "../../shared/ui/fields/JsonTextField.tsx";
import type { DynamicContextEndpoint } from "../../shared/types";

interface EndpointCacheAndHeaderOptionsProps {
  endpoint: DynamicContextEndpoint;
  onFieldChange: (event: string, fieldValue: boolean | string) => void;
  isTesting: boolean;
  disabled: boolean;
  variablesHint: ReactNode;
}

export function EndpointCacheAndHeaderOptions({
  endpoint,
  onFieldChange,
  isTesting,
  disabled,
  variablesHint,
}: EndpointCacheAndHeaderOptionsProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <LabeledCheckbox
          data-element-id="dynamic-context-endpoint-cache-checkbox"
          checked={!!endpoint.enableCache}
          onChange={(event) => {
            onFieldChange("enableCache", event.target.checked);
          }}
          disabled={isTesting || disabled}
          labelClassName="text-sm"
          label={<Trans id="Enable Cache" />}
        />
        <LabeledCheckbox
          data-element-id="dynamic-context-endpoint-headers-checkbox"
          checked={!!endpoint.hasHeaders}
          onChange={(event) => {
            onFieldChange("hasHeaders", event.target.checked);
          }}
          disabled={isTesting || disabled}
          labelClassName="text-sm"
          label={<Trans id="Add Request Headers" />}
        />
        {endpoint.method === "POST" ? (
          <LabeledCheckbox
            data-element-id="dynamic-context-endpoint-body-checkbox"
            checked={!!endpoint.hasBody}
            onChange={(event) => {
              onFieldChange("hasBody", event.target.checked);
            }}
            disabled={isTesting || disabled}
            labelClassName="text-sm"
            label={<Trans id="Add Request Body" />}
          />
        ) : null}
      </div>
      {endpoint.method === "POST" && endpoint.hasBody ? (
        <JsonTextField
          elementId="dynamic-context-endpoint-body-textarea"
          label={<Trans id="Request Body (JSON)" />}
          hint={variablesHint}
          placeholder={`{
  "userID": "{userID}"
}`}
          value={endpoint.requestBody}
          onValueChange={(value) => onFieldChange("requestBody", value)}
          disabled={isTesting || disabled}
        />
      ) : null}
      {endpoint.hasHeaders ? (
        <JsonTextField
          elementId="dynamic-context-endpoint-headers-textarea"
          label={<Trans id="Request Headers (JSON)" />}
          hint={variablesHint}
          placeholder={`{
  "Content-Type": "application/json"
}`}
          value={endpoint.requestHeaders}
          onValueChange={(value) => onFieldChange("requestHeaders", value)}
          disabled={isTesting || disabled}
        />
      ) : null}
    </div>
  );
}
