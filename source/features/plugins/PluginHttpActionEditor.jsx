import { PluginHttpRequestFields } from "./PluginHttpRequestFields.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { httpMethodOptions } from "./pluginsHelpers.js";
import { CARD_BORDER_CLASS, INLINE_CODE_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { InlineLink } from "../../shared/ui/InlineLink.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.jsx";
import { MethodFieldColumn } from "../../shared/ui/layout/MethodFieldColumn.jsx";
import { ResponsiveFormRow } from "../../shared/ui/layout/ResponsiveFormRow.jsx";

function isJSONObject(json) {
  try {
    const parsed = JSON.parse(json);
    return typeof parsed == "object" && parsed !== null && !Array.isArray(parsed);
  } catch {
    return false;
  }
}

export function PluginHttpActionEditor({
  onDelete,
  onFieldChange,
  httpAction,
  testFunction,
  variables = [],
  readOnly,
  hideDetails,
}) {
  const { i18n, _ } = useLingui();
  const [isTesting, setIsTesting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isChecked, setIsChecked] = useState(false);
  const [json, setJson] = useState("");
  const runTest = async () => {
    setIsTesting(true);
    setErrorMessage(null);
    if (json && !isJSONObject(json)) {
      setIsTesting(false);
      setErrorMessage({
        error: _({
          id: "ECmZ6p" /* Failed: Test Variables must be a valid JSON object. */,
        }),
      });
      return;
    }
    try {
      const testOutcome = await testFunction(httpAction, json ? JSON.parse(json) : undefined);
      setErrorMessage({
        error: "",
        text: testOutcome,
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
    setIsTesting(false);
  };
  const methodHasBody = (inputValue) => ["POST", "PUT", "PATCH"].includes(inputValue);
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
                disabled={isTesting || readOnly}
                value={httpAction.method}
                onChange={(event) => {
                  onFieldChange("method", event.target.value);
                  if (!methodHasBody(event.target.value) && httpAction.hasBody) {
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
                disabled={isTesting || readOnly}
              />
            </Stack>
          </ResponsiveFormRow>
          <PluginHttpRequestFields
            httpAction={httpAction}
            onFieldChange={onFieldChange}
            isDisabled={isTesting}
            readOnly={readOnly}
            methodHasBody={methodHasBody}
          />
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
            disabled={isTesting}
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
          disabled={isTesting}
        >
          {isTesting ? (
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
          disabled={isTesting}
          labelClassName="text-sm"
          label={<Trans id="QfjSf_" /* Add test variables */ />}
        />
      </WrappingRow>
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
