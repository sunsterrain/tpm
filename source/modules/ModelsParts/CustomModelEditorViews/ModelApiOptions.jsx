import { SecretInput } from "../../ui/SecretInput.jsx";
import {
  formLabelClasses,
  modelInputClasses,
  defaultApiEndpoints,
} from "../../Models.jsx";
import { HelpCircleOutlineIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { v4 as uuidv4 } from "uuid";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { RequiredLabel } from "../../components/common/RequiredLabel.jsx";
import { ModelFieldLabel } from "../../components/blocks/ModelFieldLabel.jsx";
export function ModelApiOptions({
  apiType,
  setState,
  setState2,
  setState3,
  setState4,
  getParameterGroup,
  locked,
  showClaudeBedrockOption,
  getExamplePlaceholder,
  endpoint,
  setState5,
  authType,
  _,
  filtered,
}) {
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
              setState("aws-credentials");
              setState2([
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
              setState("api-key-header");
              setState2([
                {
                  id: uuidv4(),
                  key: "apiKey",
                  value: "",
                },
              ]);
            }
            setState3(inputValue);
            setState4(getParameterGroup(inputValue));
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
            onChange={(event) => setState5(event.target.value)}
            disabled={locked}
            required={true}
          />
          {defaultApiEndpoints[apiType] ? (
            <Row
              mt="2"
              align="start"
              gap="1.5"
              textSize="xs"
              className="text-gray-500 dark:text-gray-400"
            >
              <HelpCircleOutlineIcon className="h-3.5 w-3.5 mt-[1px] flex-shrink-0" />
              <p className="break-all">
                <Trans
                  id="nE7Ohu"
                  /* Endpoint must be compatible with {0} API format */ values={{
                    0: defaultApiEndpoints[apiType],
                  }}
                />
              </p>
            </Row>
          ) : null}
        </div>
      ) : null}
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
            setState(inputValue);
            if (inputValue === "api-key-header") {
              setState2([
                {
                  id: uuidv4(),
                  key: "Authorization",
                  value: "",
                },
              ]);
            } else if (inputValue === "aws-credentials") {
              setState2([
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
      {authType === "api-key-header" ? (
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
            <input
              dir="ltr"
              data-element-id="custom-model-auth-header-key-input"
              type="text"
              placeholder={getExamplePlaceholder("Authorization")}
              className={modelInputClasses}
              value={filtered[0]?.key || ""}
              onChange={(event) => {
                const items = [...filtered];
                if (items[0]) {
                  items[0] = {
                    ...items[0],
                    key: event.target.value,
                  };
                } else {
                  items[0] = {
                    id: uuidv4(),
                    key: event.target.value,
                    value: "",
                  };
                }
                setState2(items);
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
              value={filtered[0]?.value}
              onChange={(event) => {
                const items = [...filtered];
                if (items[0]) {
                  items[0] = {
                    ...items[0],
                    value: event,
                  };
                } else {
                  items[0] = {
                    id: uuidv4(),
                    key: "Authorization",
                    value: event,
                  };
                }
                setState2(items);
              }}
              disabled={locked}
            />
          </div>
        </ResponsiveGrid>
      ) : null}
      {authType === "aws-credentials" ? (
        <Stack space="4">
          <div>
            <ModelFieldLabel>
              <Trans id="J-3vI0" /* AWS Access Key */ />
            </ModelFieldLabel>
            <SecretInput
              data-element-id="custom-model-aws-access-key-input"
              type="text"
              placeholder={getExamplePlaceholder("AKIAIOSFODNN7EXAMPLE")}
              className={modelInputClasses}
              value={
                filtered.find((item) => item.key === "awsAccessKey")?.value
              }
              onChange={(event) => {
                setState2(
                  filtered.map((item) =>
                    item.key === "awsAccessKey"
                      ? {
                          ...item,
                          value: event,
                        }
                      : item,
                  ),
                );
              }}
              disabled={locked}
            />
          </div>
          <div>
            <ModelFieldLabel>
              <Trans id="e6pKjo" /* AWS Secret Key */ />
            </ModelFieldLabel>
            <SecretInput
              data-element-id="custom-model-aws-secret-key-input"
              placeholder={getExamplePlaceholder(
                "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
              )}
              className={modelInputClasses}
              value={
                filtered.find((item) => item.key === "awsSecretKey")?.value
              }
              onChange={(event) => {
                setState2(
                  filtered.map((item) =>
                    item.key === "awsSecretKey"
                      ? {
                          ...item,
                          value: event,
                        }
                      : item,
                  ),
                );
              }}
              disabled={locked}
            />
          </div>
          <div>
            <ModelFieldLabel>
              <Trans id="EcVjJr" /* AWS Region */ />
            </ModelFieldLabel>
            <SecretInput
              data-element-id="custom-model-aws-region-input"
              type="text"
              placeholder={getExamplePlaceholder("us-east-1")}
              className={modelInputClasses}
              value={filtered.find((item) => item.key === "awsRegion")?.value}
              onChange={(event) => {
                setState2(
                  filtered.map((item) =>
                    item.key === "awsRegion"
                      ? {
                          ...item,
                          value: event,
                        }
                      : item,
                  ),
                );
              }}
              disabled={locked}
            />
          </div>
        </Stack>
      ) : null}
    </Stack>
  );
}
