import type { ReactNode } from "react";
import { EndpointCacheAndHeaderOptions } from "./EndpointCacheAndHeaderOptions.tsx";
import { EndpointCachePolicyField } from "./EndpointCachePolicyField.tsx";

import { ResponsiveFormRow } from "../../shared/ui/layout/ResponsiveFormRow.tsx";
import { MethodFieldColumn } from "../../shared/ui/layout/MethodFieldColumn.tsx";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { Trans, useLingui } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { endpointMethodOptions } from "./dynamicContextEndpointEditorConstants.ts";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";

import type { DynamicContextEndpoint } from "../../shared/types";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface EndpointFieldsProps {
  showLoadingSpinner: boolean;
  disabled: boolean;
  endpoint: DynamicContextEndpoint;
  onFieldChange: (...args: any[]) => void;
  variablesHint: ReactNode;
  testEndpoint: () => void;
  errorMessage: any;
}

export function EndpointFields({
  showLoadingSpinner,
  disabled,
  endpoint,
  onFieldChange,
  variablesHint,
  testEndpoint,
  errorMessage,
}: EndpointFieldsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="space-y-4">
      <ResponsiveFormRow>
        <MethodFieldColumn>
          <FormLabel as="div">
            <Trans id="HTTP Method" />
          </FormLabel>
          <PrefixedSelect
            data-element-id="dynamic-context-endpoint-method-select"
            disabled={showLoadingSpinner || disabled}
            value={endpoint.method}
            onChange={(event) => {
              onFieldChange("method", event.target.value);
            }}
            options={endpointMethodOptions}
          />
        </MethodFieldColumn>
        <div className="w-full min-w-0 space-y-2">
          <FormLabel as="div">
            <Trans id="Endpoint URL" />
          </FormLabel>
          <StyledTextInput
            data-element-id="dynamic-context-endpoint-url-input"
            placeholder="https://yourapi.example.com/last-10-tweets.json"
            value={endpoint.url}
            onChange={(event) => {
              onFieldChange("url", event.target.value);
            }}
            disabled={showLoadingSpinner || disabled}
          />
        </div>
      </ResponsiveFormRow>
      <EndpointCacheAndHeaderOptions
        endpoint={endpoint}
        onFieldChange={onFieldChange}
        isTesting={showLoadingSpinner}
        disabled={disabled}
        variablesHint={variablesHint}
      />
      {endpoint.enableCache ? (
        <EndpointCachePolicyField
          isTesting={showLoadingSpinner}
          disabled={disabled}
          endpoint={endpoint}
          onFieldChange={onFieldChange}
        />
      ) : null}
      <div>
        <ThemedButton
          icon={
            showLoadingSpinner ? (
              <LoadingSpinner className="w-4 h-4" />
            ) : (
              <ArrowRightIcon className="w-4 h-4" />
            )
          }
          data-element-id="dynamic-context-endpoint-test-button"
          onClick={() => {
            testEndpoint();
          }}
          type="submit"
          className="!text-sm"
          disabled={showLoadingSpinner || disabled}
        >
          <Trans id="Test Endpoint" />
        </ThemedButton>
      </div>
      {errorMessage ? (
        <div className="space-y-2">
          {errorMessage.error ? (
            <div className="text-sm text-red-600 dark:text-red-400 font-semibold">
              <Trans id="Endpoint Test Failed:" />
            </div>
          ) : (
            <>
              <div className="text-sm text-green-600 dark:text-green-400 font-semibold">
                <Trans id="Endpoint Test Success:" />
                {" ("}
                <Trans
                  id="{0, plural, one {# character} other {# characters}}"
                  values={{
                    0: errorMessage.text?.length || 0,
                  }}
                />
                )
              </div>
              <HelpText as="div">
                <Trans id="Note: The content of the API response will be injected to the system prompt, keep your API response short to avoid exceeding the context limit. The best response format is Markdown or Formatted JSON. API responses that are longer than 15% of the model context length will be truncated automatically." />
              </HelpText>
            </>
          )}
          {errorMessage.error ? (
            <StyledTextarea
              data-element-id="dynamic-context-endpoint-test-error-textarea"
              rows={3}
              value={errorMessage?.error}
              readOnly={true}
            />
          ) : (
            <StyledTextarea
              data-element-id="dynamic-context-endpoint-test-result-textarea"
              rows={3}
              value={errorMessage?.text}
              readOnly={true}
            />
          )}
        </div>
      ) : null}
    </div>
  );
}
