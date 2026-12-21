import { SecretInput } from "../../ui/SecretInput.jsx";
import {
  formLabelClasses,
  modelInputClasses,
  defaultApiEndpoints,
} from "../../Models.jsx";
import { HelpCircleOutlineIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { Trans } from "@lingui/react";
export function renderModelApiOptions({
  eg,
  eM,
  eI,
  ef,
  tc,
  ti,
  locked,
  showClaudeBedrockOption,
  G,
  ec,
  ep,
  eC,
  Z,
  eO,
}) {
  return (
    <div className="space-y-5">
      <div>
        <label className={formLabelClasses}>
          <Trans id="KHn76P" /> <span className="text-red-500">*</span>
        </label>
        <select
          data-element-id="custom-model-api-type-select"
          className={modelInputClasses}
          value={eg}
          onChange={(e) => {
            let value = e.target.value;
            if ("bedrock-claude" === value) {
              eM("aws-credentials");
              eI([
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
            if ("gemini" === value) {
              eM("api-key-header");
              eI([
                {
                  id: uuidv4(),
                  key: "apiKey",
                  value: "",
                },
              ]);
            }
            ef(value);
            tc(ti(value));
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
      {"bedrock-claude" !== eg ? (
        <div>
          <label className={formLabelClasses}>
            <Trans id="T3juzf" /> <span className="text-red-500">*</span>
          </label>
          <input
            data-element-id="custom-model-endpoint-input"
            dir="ltr"
            type="text"
            placeholder={G(
              "gemini" === eg
                ? "https://generativelanguage.googleapis.com/v1beta/models"
                : "http://localhost:8080/v1/completions",
            )}
            className={modelInputClasses}
            value={ec}
            autoComplete="off"
            onChange={(e) => ep(e.target.value)}
            disabled={locked}
            required={true}
          />
          {defaultApiEndpoints[eg] ? (
            <div className="mt-2 flex items-start gap-1.5 text-xs text-gray-500 dark:text-gray-400">
              <HelpCircleOutlineIcon className="h-3.5 w-3.5 mt-[1px] flex-shrink-0" />
              <p className="break-all">
                <Trans
                  id="nE7Ohu"
                  values={{
                    0: defaultApiEndpoints[eg],
                  }}
                />
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
      <div>
        <label className={formLabelClasses}>
          <Trans id="K8IGKf" />
        </label>
        <select
          data-element-id="custom-model-auth-type-select"
          className={modelInputClasses}
          value={eC}
          onChange={(e) => {
            let value = e.target.value;
            eM(value);
            "api-key-header" === value
              ? eI([
                  {
                    id: uuidv4(),
                    key: "Authorization",
                    value: "",
                  },
                ])
              : "aws-credentials" === value &&
                eI([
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
            {Z({
              id: "TL52aU",
            })}
          </option>
          <option value="api-key-header">
            {Z({
              id: "X9UlCG",
            })}
          </option>
          <option value="aws-credentials">
            {Z({
              id: "McONsA",
            })}
          </option>
        </select>
      </div>
      {"api-key-header" === eC ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={formLabelClasses}>
              <Trans id="F6Go3M" />
            </label>
            <input
              dir="ltr"
              data-element-id="custom-model-auth-header-key-input"
              type="text"
              placeholder={G("Authorization")}
              className={modelInputClasses}
              value={eO[0]?.key || ""}
              onChange={(e) => {
                let t = [...eO];
                t[0]
                  ? (t[0] = {
                      ...t[0],
                      key: e.target.value,
                    })
                  : (t[0] = {
                      id: uuidv4(),
                      key: e.target.value,
                      value: "",
                    });
                eI(t);
              }}
              disabled={locked}
            />
          </div>
          <div>
            <label className={formLabelClasses}>
              <Trans id="BCL8Ot" />
            </label>
            <SecretInput
              data-element-id="custom-model-auth-header-value-input"
              placeholder={G("Bearer sk-...")}
              className={modelInputClasses}
              value={eO[0]?.value}
              onChange={(e) => {
                let t = [...eO];
                t[0]
                  ? (t[0] = {
                      ...t[0],
                      value: e,
                    })
                  : (t[0] = {
                      id: uuidv4(),
                      key: "Authorization",
                      value: e,
                    });
                eI(t);
              }}
              disabled={locked}
            />
          </div>
        </div>
      ) : null}
      {"aws-credentials" === eC ? (
        <div className="space-y-4">
          <div>
            <label className={formLabelClasses}>
              <Trans id="J-3vI0" />
            </label>
            <SecretInput
              data-element-id="custom-model-aws-access-key-input"
              type="text"
              placeholder={G("AKIAIOSFODNN7EXAMPLE")}
              className={modelInputClasses}
              value={eO.find((e) => "awsAccessKey" === e.key)?.value}
              onChange={(e) => {
                eI(
                  eO.map((t) =>
                    "awsAccessKey" === t.key
                      ? {
                          ...t,
                          value: e,
                        }
                      : t,
                  ),
                );
              }}
              disabled={locked}
            />
          </div>
          <div>
            <label className={formLabelClasses}>
              <Trans id="e6pKjo" />
            </label>
            <SecretInput
              data-element-id="custom-model-aws-secret-key-input"
              placeholder={G("wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY")}
              className={modelInputClasses}
              value={eO.find((e) => "awsSecretKey" === e.key)?.value}
              onChange={(e) => {
                eI(
                  eO.map((t) =>
                    "awsSecretKey" === t.key
                      ? {
                          ...t,
                          value: e,
                        }
                      : t,
                  ),
                );
              }}
              disabled={locked}
            />
          </div>
          <div>
            <label className={formLabelClasses}>
              <Trans id="EcVjJr" />
            </label>
            <SecretInput
              data-element-id="custom-model-aws-region-input"
              type="text"
              placeholder={G("us-east-1")}
              className={modelInputClasses}
              value={eO.find((e) => "awsRegion" === e.key)?.value}
              onChange={(e) => {
                eI(
                  eO.map((t) =>
                    "awsRegion" === t.key
                      ? {
                          ...t,
                          value: e,
                        }
                      : t,
                  ),
                );
              }}
              disabled={locked}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
