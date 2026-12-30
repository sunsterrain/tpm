import { JsonTextField } from "../../shared/ui/fields/JsonTextField.tsx";

import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { Trans, useLingui } from "@lingui/react";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { requestBodyFormatOptions, responseTransformOptions } from "./pluginsHelpers.ts";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";

import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import type { HttpAction } from "../../shared/types";
import { HelpText } from "../../shared/ui/HelpText.tsx";

interface PluginHttpRequestFieldsProps {
  httpAction: HttpAction;
  onFieldChange: (
    field: string,
    checked: boolean | { engine: string; expression: string } | string,
  ) => void;
  isDisabled: boolean;
  readOnly: boolean;
  methodHasBody: (inputValue: string) => boolean;
}

export function PluginHttpRequestFields({
  httpAction,
  onFieldChange,
  isDisabled,
  readOnly,
  methodHasBody,
}: PluginHttpRequestFieldsProps) {
  const { i18n } = useLingui();
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <LabeledCheckbox
          data-element-id="plugins-action-headers-checkbox"
          checked={!!httpAction.hasHeaders}
          onChange={(event) => {
            onFieldChange("hasHeaders", event.target.checked);
          }}
          disabled={isDisabled || readOnly}
          labelClassName="text-sm"
          label={<Trans id="Add Request Headers" />}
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
            label={<Trans id="Add Request Body" />}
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
          label={<Trans id="Add Post-Processing" />}
        />
      </div>
      {httpAction.hasHeaders ? (
        <JsonTextField
          elementId="plugins-action-headers-textarea"
          label={<Trans id="Request Headers (JSON)" />}
          placeholder={`{
  "Content-Type": "application/json"
}`}
          value={httpAction.requestHeaders}
          onValueChange={(value) => onFieldChange("requestHeaders", value)}
          disabled={isDisabled || readOnly}
        />
      ) : null}
      {httpAction.hasBody ? (
        <JsonTextField
          elementId="plugins-action-body-textarea"
          label={<Trans id="Request Body (JSON)" />}
          placeholder={`{
  "userID": "{userID}"
}`}
          value={httpAction.requestBody}
          onValueChange={(value) => onFieldChange("requestBody", value)}
          disabled={isDisabled || readOnly}
        />
      ) : null}
      {httpAction.hasBody ? (
        <div className="space-y-2">
          <div>
            <FormLabel as="div">
              <Trans id="Request Body Format" />
            </FormLabel>
            <HelpText as="div" className="mt-1">
              <Trans id="If 'FormData' is selected, the request body JSON will be converted to FormData." />
            </HelpText>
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
        </div>
      ) : null}
      {httpAction.hasResultTransform ? (
        <div className="space-y-2">
          <div>
            <FormLabel as="div">
              <Trans id="Post-Processing" />
            </FormLabel>
            <HelpText as="div" className="mt-1">
              <Trans id="Note: Post-Processing only works with JSON responses." />{" "}
              <InlineLink
                data-element-id="plugins-action-post-processing-docs-link"
                href="/plugins-docs"
                target="_blank"
              >
                <Trans id="Learn more" />
              </InlineLink>
            </HelpText>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3">
            <div className="shrink-0 w-full sm:w-64 space-y-2">
              <FormLabel as="div">
                <Trans id="Processing Engine:" />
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
                options={responseTransformOptions.map((responseTransformOption) => ({
                  ...responseTransformOption,
                  label: i18n._(responseTransformOption.label),
                }))}
              />
            </div>
            {httpAction.resultTransform?.engine === "jmes" ? (
              <div className="w-full min-w-0 space-y-2">
                <FormLabel>
                  <Trans id="Expression:" />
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
              </div>
            ) : httpAction.resultTransform?.engine === "handlebars" ? (
              <div className="w-full min-w-0 space-y-2">
                <FormLabel>
                  <Trans id="Template:" />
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
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
