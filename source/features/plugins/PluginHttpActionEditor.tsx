import { PluginHttpRequestFields } from "./PluginHttpRequestFields.tsx";

import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { httpMethodOptions } from "./pluginsHelpers.ts";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";

import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";

import { MethodFieldColumn } from "../../shared/ui/layout/MethodFieldColumn.tsx";
import { ResponsiveFormRow } from "../../shared/ui/layout/ResponsiveFormRow.tsx";
import type { HttpAction } from "../../shared/types";

function isJSONObject(json: string) {
  try {
    const parsed = JSON.parse(json);
    return typeof parsed == "object" && parsed !== null && !Array.isArray(parsed);
  } catch {
    return false;
  }
}

interface PluginHttpActionEditorProps {
  onDelete?: () => void;
  onFieldChange: (
    field: string,
    checked: string | boolean | { engine: string; expression: string },
  ) => void;
  httpAction: HttpAction;
  testFunction: (httpActionToTest: HttpAction, testVariables: Record<string, any>) => any;
  variables?: any[];
  readOnly: boolean;
  hideDetails?: boolean;
}

export function PluginHttpActionEditor({
  onDelete,
  onFieldChange,
  httpAction,
  testFunction,
  variables = [],
  readOnly,
  hideDetails,
}: PluginHttpActionEditorProps) {
  const { i18n, _: translate } = useLingui();
  const [isTesting, setIsTesting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<any>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [json, setJson] = useState("");
  const runTest = async () => {
    setIsTesting(true);
    setErrorMessage(null);
    if (json && !isJSONObject(json)) {
      setIsTesting(false);
      setErrorMessage({
        error: translate("Failed: Test Variables must be a valid JSON object."),
      });
      return;
    }
    try {
      const testOutcome = await testFunction(httpAction, json ? JSON.parse(json) : undefined);
      setErrorMessage({
        error: "",
        text: testOutcome,
      });
    } catch (error: any) {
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
  const methodHasBody = (inputValue: string) => ["POST", "PUT", "PATCH"].includes(inputValue);
  return (
    <div className="space-y-4 p-4 rounded-xl border border-slate-200 dark:border-white/10">
      <div className="text-sm text-slate-600 dark:text-slate-400">
        <div>
          <Trans id="Available variables" />
          {":"}{" "}
          {variables.length
            ? variables.map((variable) => (
                <code
                  className="rounded bg-slate-900/10 dark:bg-white/10 px-1 py-0.5 text-xs mx-0.5"
                  key={variable}
                >{`{${variable}}`}</code>
              ))
            : translate("(No variables)")}
          {"."}{" "}
          <Trans id="You can use these variables in Request URL, Request Body, and Request Headers." />{" "}
          <InlineLink
            data-element-id="plugins-action-variables-docs-link"
            href="/plugins-docs"
            target="_blank"
          >
            <Trans id="Learn more" />
          </InlineLink>
        </div>
      </div>
      {hideDetails ? null : (
        <>
          <ResponsiveFormRow>
            <MethodFieldColumn>
              <FormLabel as="div">
                <Trans id="HTTP Method" />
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
            <div className="w-full min-w-0 space-y-2">
              <FormLabel as="div">
                <Trans id="Endpoint URL" />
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
            </div>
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
        <div className="space-y-2">
          <FormLabel as="div">
            <Trans id="Test Variables (JSON)" />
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
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <ThemedButton
          icon={
            isTesting ? (
              <LoadingSpinner className="w-4 h-4" />
            ) : (
              <ArrowRightIcon className="w-4 h-4" />
            )
          }
          data-element-id="plugins-action-test-button"
          onClick={() => {
            runTest();
          }}
          type="submit"
          className="!text-sm"
          disabled={isTesting}
        >
          <Trans id="Send test request" />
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
          label={<Trans id="Add test variables" />}
        />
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
        </div>
      ) : null}
    </div>
  );
}
