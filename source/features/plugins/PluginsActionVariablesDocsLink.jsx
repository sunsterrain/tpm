import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  httpMethodOptions,
  requestBodyFormatOptions,
  responseTransformOptions,
} from "./pluginsHelpers.js";
import {
  CARD_BORDER_CLASS,
  MUTED_TEXT_CLASS,
  INLINE_CODE_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { InlineLink } from "../../shared/ui/InlineLink.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { RedSemiboldText } from "../../shared/ui/common/RedSemiboldText.jsx";
import { GreenSemiboldText } from "../../shared/ui/common/GreenSemiboldText.jsx";
import { MethodFieldColumn } from "../../shared/ui/layout/MethodFieldColumn.jsx";
import { ResponsiveFormRow } from "../../shared/ui/layout/ResponsiveFormRow.jsx";
import {
  ProcessingEngineColumn,
  ProcessingEngineSection,
} from "./PluginsActionVariablesDocsLinkElements.jsx";

function isJSONObject(json) {
  try {
    const parsed = JSON.parse(json);
    return (
      typeof parsed == "object" && parsed !== null && !Array.isArray(parsed)
    );
  } catch {
    return false;
  }
}

export function PluginsActionVariablesDocsLink({
  onDelete,
  onFieldChange,
  httpAction,
  testFunction,
  variables = [],
  readOnly,
  hideDetails,
}) {
  const { i18n, _ } = useLingui();
  const [isDisabled, setIsDisabled] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [json, setJson] = useState("");
  const runTest = async () => {
    setIsDisabled(true);
    setErrorMessage(null);
    if (json && !isJSONObject(json)) {
      setIsDisabled(false);
      setErrorMessage({
        error: _({
          id: "ECmZ6p" /* Failed: Test Variables must be a valid JSON object. */,
        }),
      });
      return;
    }
    try {
      const testFunctionResult = await testFunction(
        httpAction,
        json ? JSON.parse(json) : undefined,
      );
      setErrorMessage({
        error: "",
        text: testFunctionResult,
      });
    } catch (error) {
      console.log("httpAction error", error);
      setErrorMessage({
        error: handleI18nMessage({
          i18n,
          message: error?.message,
        }),
      });
    }
    setIsDisabled(false);
  };
  const methodHasBody = (inputValue) =>
    ["POST", "PUT", "PATCH"].includes(inputValue);
  return (
    <Stack space="4" padding="4" className={joinClassNames(CARD_BORDER_CLASS)}>
      <MutedText>
        <div>
          <Trans id="TJCWpw" /* Available variables */ />
          {":"}{" "}
          {variables.length
            ? variables.map((variable) => (
                <code
                  className={joinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
                  key={variable}
                >{`{${variable}}`}</code>
              ))
            : _({
                id: "DzGwzA" /* (No variables) */,
              })}
          {"."}{" "}
          <Trans
            id="2kRU2j" /* You can use these variables in Request URL, Request Body, and Request Headers. */
          />{" "}
          <InlineLink
            data-element-id="plugins-action-variables-docs-link"
            href="/plugins-docs"
            target="_blank"
          >
            <Trans id="zwWKhA" /* Learn more */ />
          </InlineLink>
        </div>
      </MutedText>
      {hideDetails ? null : (
        <>
          <ResponsiveFormRow>
            <MethodFieldColumn>
              <FormLabel as="div">
                <Trans id="bHXYoC" /* HTTP Method */ />
              </FormLabel>
              <PrefixedSelect
                data-element-id="plugins-action-method-select"
                disabled={isDisabled || readOnly}
                value={httpAction.method}
                onChange={(event) => {
                  onFieldChange("method", event.target.value);
                  if (
                    !methodHasBody(event.target.value) &&
                    httpAction.hasBody
                  ) {
                    onFieldChange("hasBody", false);
                  }
                }}
                options={httpMethodOptions}
              />
            </MethodFieldColumn>
            <Stack fullWidth minZero space="2">
              <FormLabel as="div">
                <Trans id="T3juzf" /* Endpoint URL */ />
              </FormLabel>
              <StyledTextInput
                data-element-id="plugins-action-url-input"
                dir="ltr"
                placeholder="https://yourapi.example.com/last-10-tweets.json"
                value={httpAction.url}
                onChange={(event) => {
                  onFieldChange("url", event.target.value);
                }}
                disabled={isDisabled || readOnly}
              />
            </Stack>
          </ResponsiveFormRow>
          <Stack space="4">
            <WrappingRow align="center" gapX="6" gapY="2">
              <LabeledCheckbox
                data-element-id="plugins-action-headers-checkbox"
                checked={!!httpAction.hasHeaders}
                onChange={(event) => {
                  onFieldChange("hasHeaders", event.target.checked);
                }}
                disabled={isDisabled || readOnly}
                labelClassName="text-sm"
                label={<Trans id="Ghn0ZA" /* Add Request Headers */ />}
              />
              {methodHasBody(httpAction.method) ? (
                <LabeledCheckbox
                  data-element-id="plugins-action-body-checkbox"
                  checked={!!httpAction.hasBody}
                  onChange={(event) => {
                    onFieldChange("hasBody", event.target.checked);
                  }}
                  disabled={isDisabled || readOnly}
                  labelClassName="text-sm"
                  label={<Trans id="KVJGUP" /* Add Request Body */ />}
                />
              ) : null}
              <LabeledCheckbox
                data-element-id="plugins-action-post-processing-checkbox"
                checked={!!httpAction.hasResultTransform}
                onChange={(event) => {
                  onFieldChange("hasResultTransform", event.target.checked);
                  if (event.target.checked && !httpAction.resultTransform) {
                    onFieldChange("resultTransform", {
                      engine: "jmes",
                      expression: "",
                    });
                  }
                }}
                disabled={isDisabled || readOnly}
                labelClassName="text-sm"
                label={<Trans id="QGP6it" /* Add Post-Processing */ />}
              />
            </WrappingRow>
            {httpAction.hasHeaders ? (
              <Stack space="2">
                <FormLabel as="div">
                  <Trans id="ArNNAV" /* Request Headers (JSON) */ />
                </FormLabel>
                <StyledTextarea
                  data-element-id="plugins-action-headers-textarea"
                  placeholder={`{
  "Content-Type": "application/json"
}`}
                  rows={3}
                  value={httpAction.requestHeaders}
                  onChange={(event) => {
                    onFieldChange("requestHeaders", event.target.value);
                  }}
                  disabled={isDisabled || readOnly}
                />
              </Stack>
            ) : null}
            {httpAction.hasBody ? (
              <Stack space="2">
                <FormLabel as="div">
                  <Trans id="yWOswz" /* Request Body (JSON) */ />
                </FormLabel>
                <StyledTextarea
                  data-element-id="plugins-action-body-textarea"
                  placeholder={`{
  "userID": "{userID}"
}`}
                  rows={3}
                  value={httpAction.requestBody}
                  onChange={(event) => {
                    onFieldChange("requestBody", event.target.value);
                  }}
                  disabled={isDisabled || readOnly}
                />
              </Stack>
            ) : null}
            {httpAction.hasBody ? (
              <Stack space="2">
                <div>
                  <FormLabel as="div">
                    <Trans id="dZjnSE" /* Request Body Format */ />
                  </FormLabel>
                  <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                    <Trans
                      id="Ffcffi" /* If 'FormData' is selected, the request body JSON will be converted to FormData. */
                    />
                  </Stack>
                </div>
                <PrefixedSelect
                  data-element-id="plugins-action-body-format-select"
                  value={httpAction.requestBodyFormat || "json"}
                  onChange={(event) => {
                    onFieldChange("requestBodyFormat", event.target.value);
                  }}
                  disabled={isDisabled || readOnly}
                  options={requestBodyFormatOptions}
                />
              </Stack>
            ) : null}
            {httpAction.hasResultTransform ? (
              <Stack space="2">
                <div>
                  <FormLabel as="div">
                    <Trans id="gF9SeK" /* Post-Processing */ />
                  </FormLabel>
                  <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                    <Trans
                      id="EuE1GI" /* Note: Post-Processing only works with JSON responses. */
                    />{" "}
                    <InlineLink
                      data-element-id="plugins-action-post-processing-docs-link"
                      href="/plugins-docs"
                      target="_blank"
                    >
                      <Trans id="zwWKhA" /* Learn more */ />
                    </InlineLink>
                  </Stack>
                </div>
                <ProcessingEngineColumn>
                  <ProcessingEngineSection>
                    <FormLabel as="div">
                      <Trans id="k-M-xc" /* Processing Engine: */ />
                    </FormLabel>
                    <PrefixedSelect
                      data-element-id="plugins-action-engine-select"
                      disabled={isDisabled || readOnly}
                      value={httpAction.resultTransform?.engine}
                      onChange={(event) => {
                        onFieldChange("resultTransform", {
                          ...(httpAction.resultTransform || {}),
                          engine: event.target.value,
                        });
                      }}
                      options={responseTransformOptions.map(
                        (responseTransformOption) => ({
                          ...responseTransformOption,
                          label: i18n._(responseTransformOption.label),
                        }),
                      )}
                    />
                  </ProcessingEngineSection>
                  {httpAction.resultTransform?.engine === "jmes" ? (
                    <Stack fullWidth minZero space="2">
                      <FormLabel>
                        <Trans id="JToDwi" /* Expression: */ />
                      </FormLabel>
                      <StyledTextInput
                        data-element-id="plugins-action-expression-input"
                        placeholder="locations[?state == 'WA'].name | sort(@) | {WashingtonCities: join(', ', @)}"
                        value={httpAction.resultTransform?.expression}
                        onChange={(event) => {
                          onFieldChange("resultTransform", {
                            ...(httpAction.resultTransform || {}),
                            expression: event.target.value,
                          });
                        }}
                        disabled={isDisabled || readOnly}
                      />
                    </Stack>
                  ) : httpAction.resultTransform?.engine === "handlebars" ? (
                    <Stack fullWidth minZero space="2">
                      <FormLabel>
                        <Trans id="lHk6rb" /* Template: */ />
                      </FormLabel>
                      <StyledTextarea
                        data-element-id="plugins-action-template-textarea"
                        rows={3}
                        placeholder="<p>{{firstname}} {{lastname}}</p>"
                        value={httpAction.resultTransform?.templateString}
                        onChange={(event) => {
                          onFieldChange("resultTransform", {
                            ...(httpAction.resultTransform || {}),
                            templateString: event.target.value,
                          });
                        }}
                        disabled={isDisabled || readOnly}
                      />
                    </Stack>
                  ) : null}
                </ProcessingEngineColumn>
              </Stack>
            ) : null}
          </Stack>
        </>
      )}
      {isChecked ? (
        <Stack space="2">
          <FormLabel as="div">
            <Trans id="cQfI46" /* Test Variables (JSON) */ />
          </FormLabel>
          <StyledTextarea
            data-element-id="plugins-action-test-variables-textarea"
            placeholder={`{
  "userID": "{userID}"
}`}
            rows={3}
            value={json}
            onChange={(event) => {
              setJson(event.target.value);
            }}
            disabled={isDisabled}
          />
        </Stack>
      ) : null}
      <WrappingRow align="center" gapX="4" gapY="2">
        <ThemedButton
          data-element-id="plugins-action-test-button"
          onClick={() => {
            runTest();
          }}
          type="submit"
          text="sm"
          disabled={isDisabled}
        >
          {isDisabled ? (
            <LoadingSpinner className="w-4 h-4" />
          ) : (
            <ArrowRightIcon className="w-4 h-4" />
          )}
          <span>
            <Trans id="md0FZu" /* Send test request */ />
          </span>
        </ThemedButton>
        <LabeledCheckbox
          data-element-id="plugins-action-add-test-variables-checkbox"
          checked={isChecked}
          onChange={(event) => {
            setIsChecked(event.target.checked);
            if (event.target.checked && !json) {
              setJson(
                JSON.stringify(
                  variables.reduce((accumulator, variable) => {
                    accumulator[variable] = "test value";
                    return accumulator;
                  }, {}),
                  null,
                  2,
                ),
              );
            }
          }}
          disabled={isDisabled}
          labelClassName="text-sm"
          label={<Trans id="QfjSf_" /* Add test variables */ />}
        />
      </WrappingRow>
      {errorMessage ? (
        <Stack space="2">
          {errorMessage.error ? (
            <RedSemiboldText>
              <Trans id="sCG3Yu" /* Endpoint Test Failed: */ />
            </RedSemiboldText>
          ) : (
            <>
              <GreenSemiboldText>
                <Trans id="Wagt7O" /* Endpoint Test Success: */ />
                {" ("}
                <Trans
                  id="IPXOXm"
                  /* {0} characters */ values={{
                    0: errorMessage.text?.length || 0,
                  }}
                />
                )
              </GreenSemiboldText>
            </>
          )}
          {errorMessage.error ? (
            <StyledTextarea
              data-element-id="plugins-action-test-result-textarea"
              rows={3}
              value={errorMessage?.error}
              readOnly={true}
            />
          ) : (
            <StyledTextarea
              data-element-id="plugins-action-test-result-textarea"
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
