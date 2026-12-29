import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { Trans } from "@lingui/react";
import { JsonTextField } from "../../shared/ui/fields/JsonTextField.tsx";
import type { DynamicContextEndpoint } from "../../shared/types";

interface EndpointCacheAndHeaderOptionsProps {
  endpoint: DynamicContextEndpoint;
  onFieldChange: (event: string, fieldValue: boolean | string) => void;
  isTesting: boolean;
  disabled: boolean;
  renderMutedText: () => any;
}

export function EndpointCacheAndHeaderOptions({
  endpoint,
  onFieldChange,
  isTesting,
  disabled,
  renderMutedText,
}: EndpointCacheAndHeaderOptionsProps) {
  return (
    <Stack space="4">
      <WrappingRow align="center" gapX="6" gapY="2">
        <LabeledCheckbox
          data-element-id="dynamic-context-endpoint-cache-checkbox"
          checked={!!endpoint.enableCache}
          onChange={(event) => {
            onFieldChange("enableCache", event.target.checked);
          }}
          disabled={isTesting || disabled}
          labelClassName="text-sm"
          label={<Trans id="7PDSeD" /* Enable Cache */ />}
        />
        <LabeledCheckbox
          data-element-id="dynamic-context-endpoint-headers-checkbox"
          checked={!!endpoint.hasHeaders}
          onChange={(event) => {
            onFieldChange("hasHeaders", event.target.checked);
          }}
          disabled={isTesting || disabled}
          labelClassName="text-sm"
          label={<Trans id="Ghn0ZA" /* Add Request Headers */ />}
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
            label={<Trans id="KVJGUP" /* Add Request Body */ />}
          />
        ) : null}
      </WrappingRow>
      {endpoint.method === "POST" && endpoint.hasBody ? (
        <JsonTextField
          elementId="dynamic-context-endpoint-body-textarea"
          label={<Trans id="yWOswz" /* Request Body (JSON) */ />}
          hint={renderMutedText()}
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
          label={<Trans id="ArNNAV" /* Request Headers (JSON) */ />}
          hint={renderMutedText()}
          placeholder={`{
  "Content-Type": "application/json"
}`}
          value={endpoint.requestHeaders}
          onValueChange={(value) => onFieldChange("requestHeaders", value)}
          disabled={isTesting || disabled}
        />
      ) : null}
    </Stack>
  );
}
