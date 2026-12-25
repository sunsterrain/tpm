import { AuthenticationTypeField } from "./AuthenticationTypeField.jsx";
import { AuthHeaderFields } from "./AuthHeaderFields.jsx";
import { SecretInput } from "../../../shared/ui/SecretInput.jsx";
import { formLabelClasses, modelInputClasses, defaultApiEndpoints } from "../modelsHelpers.js";
import { v4 as uuidv4 } from "uuid";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Text } from "../../../shared/ui/Text.jsx";

import { RequiredLabel } from "../ui/RequiredLabel.jsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.jsx";
import { InlineHelpIcon } from "../ui/InlineHelpIcon.jsx";
import { MutedHintRow } from "../ui/MutedHintRow.jsx";

function AwsCredentialField({
  label,
  elementId,
  type,
  placeholder,
  value,
  onValueChange,
  disabled,
}) {
  return (
    <div>
      <ModelFieldLabel>{label}</ModelFieldLabel>
      <SecretInput
        data-element-id={elementId}
        type={type}
        placeholder={placeholder}
        className={modelInputClasses}
        value={value}
        onChange={onValueChange}
        disabled={disabled}
      />
    </div>
  );
}

export function ModelApiOptions({
  apiType,
  setAuthType,
  setAuthHeaderRows,
  setApiType,
  setSupportedParameters,
  getParameterGroup,
  locked,
  showClaudeBedrockOption,
  getExamplePlaceholder,
  endpoint,
  setEndpoint,
  authType,
  _,
  authHeaderRows,
}) {
  const getAuthHeaderValue = (headerKey) =>
    authHeaderRows.find((item) => item.key === headerKey)?.value;
  const setAuthHeaderValue = (headerKey, value) =>
    setAuthHeaderRows(
      authHeaderRows.map((item) => (item.key === headerKey ? { ...item, value } : item)),
    );

  return (
    <Stack space="5">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="KHn76P" /* API Type */ />
        </RequiredLabel>
        <select
          data-element-id="custom-model-api-type-select"
          className={modelInputClasses}
          value={apiType}
          onChange={(event) => {
            const inputValue = event.target.value;
            if (inputValue === "bedrock-claude") {
              setAuthType("aws-credentials");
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
            if (inputValue === "gemini") {
              setAuthType("api-key-header");
              setAuthHeaderRows([
                {
                  id: uuidv4(),
                  key: "apiKey",
                  value: "",
                },
              ]);
            }
            setApiType(inputValue);
            setSupportedParameters(getParameterGroup(inputValue));
          }}
          disabled={locked}
          required={true}
        >
          <option value="openai">OpenAI Chat Completions API</option>
          <option value="openai-response-api">OpenAI Responses API</option>
          <option value="claude">Claude Messages API</option>
          {showClaudeBedrockOption ? (
            <option value="bedrock-claude">Claude via Bedrock</option>
          ) : null}
          <option value="gemini">Gemini API</option>
        </select>
      </div>
      {apiType !== "bedrock-claude" ? (
        <div>
          <ModelFieldLabel>
            <Trans id="T3juzf" /* Endpoint URL */ /> <Text tone="error">*</Text>
          </ModelFieldLabel>
          <input
            data-element-id="custom-model-endpoint-input"
            dir="ltr"
            type="text"
            placeholder={getExamplePlaceholder(
              apiType === "gemini"
                ? "https://generativelanguage.googleapis.com/v1beta/models"
                : "http://localhost:8080/v1/completions",
            )}
            className={modelInputClasses}
            value={endpoint}
            autoComplete="off"
            onChange={(event) => setEndpoint(event.target.value)}
            disabled={locked}
            required={true}
          />
          {defaultApiEndpoints[apiType] ? (
            <MutedHintRow>
              <InlineHelpIcon />
              <p className="break-all">
                <Trans
                  id="nE7Ohu"
                  /* Endpoint must be compatible with {0} API format */ values={{
                    0: defaultApiEndpoints[apiType],
                  }}
                />
              </p>
            </MutedHintRow>
          ) : null}
        </div>
      ) : null}
      <AuthenticationTypeField
        authType={authType}
        setAuthType={setAuthType}
        setAuthHeaderRows={setAuthHeaderRows}
        locked={locked}
        _={_}
      />
      {authType === "api-key-header" ? (
        <AuthHeaderFields
          getExamplePlaceholder={getExamplePlaceholder}
          authHeaderRows={authHeaderRows}
          setAuthHeaderRows={setAuthHeaderRows}
          locked={locked}
        />
      ) : null}
      {authType === "aws-credentials" ? (
        <Stack space="4">
          <AwsCredentialField
            label={<Trans id="J-3vI0" /* AWS Access Key */ />}
            elementId="custom-model-aws-access-key-input"
            type="text"
            placeholder={getExamplePlaceholder("AKIAIOSFODNN7EXAMPLE")}
            value={getAuthHeaderValue("awsAccessKey")}
            onValueChange={(value) => setAuthHeaderValue("awsAccessKey", value)}
            disabled={locked}
          />
          <AwsCredentialField
            label={<Trans id="e6pKjo" /* AWS Secret Key */ />}
            elementId="custom-model-aws-secret-key-input"
            placeholder={getExamplePlaceholder("wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY")}
            value={getAuthHeaderValue("awsSecretKey")}
            onValueChange={(value) => setAuthHeaderValue("awsSecretKey", value)}
            disabled={locked}
          />
          <AwsCredentialField
            label={<Trans id="EcVjJr" /* AWS Region */ />}
            elementId="custom-model-aws-region-input"
            type="text"
            placeholder={getExamplePlaceholder("us-east-1")}
            value={getAuthHeaderValue("awsRegion")}
            onValueChange={(value) => setAuthHeaderValue("awsRegion", value)}
            disabled={locked}
          />
        </Stack>
      ) : null}
    </Stack>
  );
}
