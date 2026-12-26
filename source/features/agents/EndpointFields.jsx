import { EndpointCacheAndHeaderOptions } from "./EndpointCacheAndHeaderOptions.jsx";
import { EndpointCachePolicyField } from "./EndpointCachePolicyField.jsx";

import { Stack } from "../../shared/ui/Stack.jsx";
import { ResponsiveFormRow } from "../../shared/ui/layout/ResponsiveFormRow.jsx";
import { MethodFieldColumn } from "../../shared/ui/layout/MethodFieldColumn.jsx";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { Trans, useLingui } from "@lingui/react";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { endpointMethodOptions } from "./dynamicContextEndpointEditorConstants.ts";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";

import { StyledTextarea } from "../../shared/ui/StyledTextarea.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";

export function EndpointFields({
  showLoadingSpinner,
  disabled,
  endpoint,
  onFieldChange,
  renderMutedText,
  testEndpoint,
  errorMessage,
}) {
  const { _ } = useLingui();
  return (
    <Stack space="4">
      <ResponsiveFormRow>
        <MethodFieldColumn>
          <FormLabel as="div">
            <Trans id="bHXYoC" /* HTTP Method */ />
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
        <Stack fullWidth minZero space="2">
          <FormLabel as="div">
            <Trans id="T3juzf" /* Endpoint URL */ />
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
        </Stack>
      </ResponsiveFormRow>
      <EndpointCacheAndHeaderOptions
        endpoint={endpoint}
        onFieldChange={onFieldChange}
        isTesting={showLoadingSpinner}
        disabled={disabled}
        renderMutedText={renderMutedText}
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
          text="sm"
          disabled={showLoadingSpinner || disabled}
        >
          <Trans id="NFYITQ" /* Test Endpoint */ />
        </ThemedButton>
      </div>
      {errorMessage ? (
        <Stack space="2">
          {errorMessage.error ? (
            <Text as="div" scale="sm" tone="danger" weight="semibold">
              <Trans id="sCG3Yu" /* Endpoint Test Failed: */ />
            </Text>
          ) : (
            <>
              <Text as="div" scale="sm" tone="positive" weight="semibold">
                <Trans id="Wagt7O" /* Endpoint Test Success: */ />
                {" ("}
                <Trans
                  id="IPXOXm"
                  /* {0} characters */ values={{
                    0: errorMessage.text?.length || 0,
                  }}
                />
                )
              </Text>
              <MutedText>
                <Trans
                  id="mIHRS_" /* Note: The content of the API response will be injected to the system prompt, keep your API... */
                />
              </MutedText>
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
        </Stack>
      ) : null}
    </Stack>
  );
}
