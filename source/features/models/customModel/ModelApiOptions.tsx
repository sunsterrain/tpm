import type { Translate } from "../../../shared/types";
import { Field } from "../../../shared/ui/Field.tsx";
import { AuthenticationTypeField } from "./AuthenticationTypeField.tsx";
import { AuthHeaderFields } from "./AuthHeaderFields.tsx";
import { SecretInput } from "../../../shared/ui/SecretInput.tsx";
import { formLabelClasses, modelInputClasses, defaultApiEndpoints } from "../modelsHelpers.ts";
import { v4 as uuidv4 } from "uuid";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";

import { RequiredLabel } from "../ui/RequiredLabel.tsx";
import { ModelFieldLabel } from "../ui/ModelFieldLabel.tsx";
import { InlineHelpIcon } from "../ui/InlineHelpIcon.tsx";
import { MutedHintRow } from "../ui/MutedHintRow.tsx";
import type { Dispatch, ReactNode, SetStateAction } from "react";

interface AwsCredentialFieldProps {
  label: ReactNode;
  elementId: string;
  type?: string;
  placeholder: string;
  value: string;
  onValueChange: (event: string) => void;
  disabled: boolean;
}

function AwsCredentialField({
  label,
  elementId,
  type,
  placeholder,
  value,
  onValueChange,
  disabled,
}: AwsCredentialFieldProps) {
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

interface ModelApiOptionsProps {
  apiType: "openai" | "claude" | "openai-response-api" | "gemini" | "bedrock-claude";
  setAuthType: Dispatch<SetStateAction<string>>;
  setAuthHeaderRows: (updatedRows: { id: string; key: string; value: string }[]) => void;
  setApiType: Dispatch<any>;
  setSupportedParameters: Dispatch<any>;
  getParameterGroup: (apiType: string) => any;
  locked: boolean;
  showClaudeBedrockOption: boolean;
  getExamplePlaceholder: (example: string) => any;
  endpoint: string;
  setEndpoint: Dispatch<SetStateAction<string>>;
  authType: string;
  _: Translate;
  authHeaderRows: any[];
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
}: ModelApiOptionsProps) {
  const getAuthHeaderValue = (headerKey: string) =>
    authHeaderRows.find((item) => item.key === headerKey)?.value;
  const setAuthHeaderValue = (headerKey: string, value: string) =>
    setAuthHeaderRows(
      authHeaderRows.map((item) => (item.key === headerKey ? { ...item, value } : item)),
    );

  return (
    <Stack space="5">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="KHn76P" /* API Type */ />
        </RequiredLabel>
        <Field
          as="select"
          data-element-id="custom-model-api-type-select"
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
        </Field>
      </div>
      {apiType !== "bedrock-claude" ? (
        <div>
          <ModelFieldLabel>
            <Trans id="T3juzf" /* Endpoint URL */ /> <Text tone="error">*</Text>
          </ModelFieldLabel>
          <Field
            data-element-id="custom-model-endpoint-input"
            dir="ltr"
            type="text"
            placeholder={getExamplePlaceholder(
              apiType === "gemini"
                ? "https://generativelanguage.googleapis.com/v1beta/models"
                : "http://localhost:8080/v1/completions",
            )}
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
            value={endpoint}
            autoComplete="off"
            onChange={(event) => setEndpoint(event.target.value)}
            disabled={locked}
            required={true}
          />
          {defaultApiEndpoints[apiType] ? (
            <MutedHintRow>
              <InlineHelpIcon />
              <Text as="p" breakAll>
                <Trans
                  id="nE7Ohu"
                  /* Endpoint must be compatible with {0} API format */ values={{
                    0: defaultApiEndpoints[apiType],
                  }}
                />
              </Text>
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
