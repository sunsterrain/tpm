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
  eg: eg2,
  eM: eM2,
  eI: eI2,
  ef: ef2,
  tc: tc2,
  ti: ti2,
  locked,
  showClaudeBedrockOption,
  G: G10,
  ec: ec2,
  ep: ep2,
  eC: eC2,
  Z: Z10,
  eO: eO2,
}) {
  return (
    <Stack space="5">
      <div>
        <RequiredLabel className={formLabelClasses}>
          <Trans id="KHn76P" />
        </RequiredLabel>
        <select
          data-element-id="custom-model-api-type-select"
          className={modelInputClasses}
          value={eg2}
          onChange={(event) => {
            let value = event.target.value;
            if (value === "bedrock-claude") {
              eM2("aws-credentials");
              eI2([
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
            if (value === "gemini") {
              eM2("api-key-header");
              eI2([
                {
                  id: uuidv4(),
                  key: "apiKey",
                  value: "",
                },
              ]);
            }
            ef2(value);
            tc2(ti2(value));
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
      {eg2 !== "bedrock-claude" ? (
        <div>
          <ModelFieldLabel>
            <Trans id="T3juzf" /> <Text tone="error">*</Text>
          </ModelFieldLabel>
          <input
            data-element-id="custom-model-endpoint-input"
            dir="ltr"
            type="text"
            placeholder={G10(
              eg2 === "gemini"
                ? "https://generativelanguage.googleapis.com/v1beta/models"
                : "http://localhost:8080/v1/completions",
            )}
            className={modelInputClasses}
            value={ec2}
            autoComplete="off"
            onChange={(event) => ep2(event.target.value)}
            disabled={locked}
            required={true}
          />
          {defaultApiEndpoints[eg2] ? (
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
                  values={{
                    0: defaultApiEndpoints[eg2],
                  }}
                />
              </p>
            </Row>
          ) : null}
        </div>
      ) : null}
      <div>
        <ModelFieldLabel>
          <Trans id="K8IGKf" />
        </ModelFieldLabel>
        <select
          data-element-id="custom-model-auth-type-select"
          className={modelInputClasses}
          value={eC2}
          onChange={(event) => {
            let value = event.target.value;
            eM2(value);
            value === "api-key-header"
              ? eI2([
                  {
                    id: uuidv4(),
                    key: "Authorization",
                    value: "",
                  },
                ])
              : value === "aws-credentials" &&
                eI2([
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
          }}
          disabled={locked}
        >
          <option value="no-auth">
            {Z10({
              id: "TL52aU",
            })}
          </option>
          <option value="api-key-header">
            {Z10({
              id: "X9UlCG",
            })}
          </option>
          <option value="aws-credentials">
            {Z10({
              id: "McONsA",
            })}
          </option>
        </select>
      </div>
      {eC2 === "api-key-header" ? (
        <ResponsiveGrid
          columns={{
            base: 1,
            md: 2,
          }}
          gap={4}
        >
          <div>
            <ModelFieldLabel>
              <Trans id="F6Go3M" />
            </ModelFieldLabel>
            <input
              dir="ltr"
              data-element-id="custom-model-auth-header-key-input"
              type="text"
              placeholder={G10("Authorization")}
              className={modelInputClasses}
              value={eO2[0]?.key || ""}
              onChange={(event) => {
                let items = [...eO2];
                items[0]
                  ? (items[0] = {
                      ...items[0],
                      key: event.target.value,
                    })
                  : (items[0] = {
                      id: uuidv4(),
                      key: event.target.value,
                      value: "",
                    });
                eI2(items);
              }}
              disabled={locked}
            />
          </div>
          <div>
            <ModelFieldLabel>
              <Trans id="BCL8Ot" />
            </ModelFieldLabel>
            <SecretInput
              data-element-id="custom-model-auth-header-value-input"
              placeholder={G10("Bearer sk-...")}
              className={modelInputClasses}
              value={eO2[0]?.value}
              onChange={(event) => {
                let items = [...eO2];
                items[0]
                  ? (items[0] = {
                      ...items[0],
                      value: event,
                    })
                  : (items[0] = {
                      id: uuidv4(),
                      key: "Authorization",
                      value: event,
                    });
                eI2(items);
              }}
              disabled={locked}
            />
          </div>
        </ResponsiveGrid>
      ) : null}
      {eC2 === "aws-credentials" ? (
        <Stack space="4">
          <div>
            <ModelFieldLabel>
              <Trans id="J-3vI0" />
            </ModelFieldLabel>
            <SecretInput
              data-element-id="custom-model-aws-access-key-input"
              type="text"
              placeholder={G10("AKIAIOSFODNN7EXAMPLE")}
              className={modelInputClasses}
              value={eO2.find((item) => item.key === "awsAccessKey")?.value}
              onChange={(event) => {
                eI2(
                  eO2.map((item) =>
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
              <Trans id="e6pKjo" />
            </ModelFieldLabel>
            <SecretInput
              data-element-id="custom-model-aws-secret-key-input"
              placeholder={G10("wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY")}
              className={modelInputClasses}
              value={eO2.find((item) => item.key === "awsSecretKey")?.value}
              onChange={(event) => {
                eI2(
                  eO2.map((item) =>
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
              <Trans id="EcVjJr" />
            </ModelFieldLabel>
            <SecretInput
              data-element-id="custom-model-aws-region-input"
              type="text"
              placeholder={G10("us-east-1")}
              className={modelInputClasses}
              value={eO2.find((item) => item.key === "awsRegion")?.value}
              onChange={(event) => {
                eI2(
                  eO2.map((item) =>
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
