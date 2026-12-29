import { JsonTextField } from "../../shared/ui/fields/JsonTextField.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { Trans, useLingui } from "@lingui/react";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { requestBodyFormatOptions, responseTransformOptions } from "./pluginsHelpers.ts";
import { InlineLink } from "../../shared/ui/InlineLink.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import type { HttpAction } from "../../shared/types";

function ProcessingEngineColumn(props: StackProps) {
  return <Column responsiveRow align="stretch" className="sm:items-start" gap="3" {...props} />;
}

function ProcessingEngineSection(props: StackProps) {
  return <Stack noShrink fullWidth className="sm:w-64" space="2" {...props} />;
}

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
        <JsonTextField
          elementId="plugins-action-headers-textarea"
          label={<Trans id="ArNNAV" /* Request Headers (JSON) */ />}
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
          label={<Trans id="yWOswz" /* Request Body (JSON) */ />}
          placeholder={`{
  "userID": "{userID}"
}`}
          value={httpAction.requestBody}
          onValueChange={(value) => onFieldChange("requestBody", value)}
          disabled={isDisabled || readOnly}
        />
      ) : null}
      {httpAction.hasBody ? (
        <Stack space="2">
          <div>
            <FormLabel as="div">
              <Trans id="dZjnSE" /* Request Body Format */ />
            </FormLabel>
            <Stack mt="1" tone="body" textSize="sm">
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
            <Stack mt="1" tone="body" textSize="sm">
              <Trans id="EuE1GI" /* Note: Post-Processing only works with JSON responses. */ />{" "}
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
                options={responseTransformOptions.map((responseTransformOption) => ({
                  ...responseTransformOption,
                  label: i18n._(responseTransformOption.label),
                }))}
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
  );
}
