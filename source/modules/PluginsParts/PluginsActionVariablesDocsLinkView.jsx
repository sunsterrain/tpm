import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextarea } from "../ui/StyledTextarea.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { PrefixedSelect } from "../ui/PrefixedSelect.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import {
  httpMethodOptions,
  requestBodyFormatOptions,
  responseTransformOptions,
} from "../Plugins.jsx";
import {
  CARD_BORDER_CLASS,
  MUTED_TEXT_CLASS,
  INLINE_CODE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { FormLabel } from "../components/ui/FormLabel.jsx";
import { InlineLink } from "../components/ui/InlineLink.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { RedSemiboldText } from "../components/common/RedSemiboldText.jsx";
import { GreenSemiboldText } from "../components/common/GreenSemiboldText.jsx";
export function PluginsActionVariablesDocsLinkView({
  onDelete,
  onFieldChange,
  httpAction,
  testFunction,
  variables = [],
  readOnly,
  hideDetails,
}) {
  let { i18n, _ } = useLingui(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    [isChecked, setIsChecked] = React.useState(false),
    [value, setValue] = React.useState(""),
    callback = async () => {
      setIsDisabled(true);
      setState(null);
      if (
        value &&
        !(function (json) {
          try {
            let parsed = JSON.parse(json);
            return (
              typeof parsed == "object" &&
              parsed !== null &&
              !Array.isArray(parsed)
            );
          } catch {
            return false;
          }
        })(value)
      ) {
        setIsDisabled(false);
        setState({
          error: _({
            id: "ECmZ6p",
          }),
        });
        return;
      }
      try {
        let testFunctionResult = await testFunction(
          httpAction,
          value ? JSON.parse(value) : undefined,
        );
        setState({
          error: "",
          text: testFunctionResult,
        });
      } catch (error) {
        console.log("httpAction error", error);
        setState({
          error: handleI18nMessage({
            i18n,
            message: error?.message,
          }),
        });
      }
      setIsDisabled(false);
    },
    callback2 = (value2) => ["POST", "PUT", "PATCH"].includes(value2);
  return (
    <Stack space="4" padding="4" className={JoinClassNames(CARD_BORDER_CLASS)}>
      <MutedText>
        <div>
          <Trans id="TJCWpw" />
          {":"}{" "}
          {variables.length
            ? variables.map((variable) => (
                <code
                  className={JoinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
                  key={variable}
                >{`{${variable}}`}</code>
              ))
            : _({
                id: "DzGwzA",
              })}
          {"."} <Trans id="2kRU2j" />{" "}
          <InlineLink
            data-element-id="plugins-action-variables-docs-link"
            href="/plugins-docs"
            target="_blank"
          >
            <Trans id="zwWKhA" />
          </InlineLink>
        </div>
      </MutedText>
      {hideDetails ? null : (
        <>
          <Column
            responsiveRow
            align="stretch"
            className="sm:items-end"
            gap="3"
          >
            <Stack noShrink fullWidth className="sm:w-40" space="2">
              <FormLabel as="div">
                <Trans id="bHXYoC" />
              </FormLabel>
              <PrefixedSelect
                data-element-id="plugins-action-method-select"
                disabled={isDisabled || readOnly}
                value={httpAction.method}
                onChange={(event) => {
                  onFieldChange("method", event.target.value);
                  !callback2(event.target.value) &&
                    httpAction.hasBody &&
                    onFieldChange("hasBody", false);
                }}
                options={httpMethodOptions}
              />
            </Stack>
            <Stack fullWidth minZero space="2">
              <FormLabel as="div">
                <Trans id="T3juzf" />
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
          </Column>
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
                label={<Trans id="Ghn0ZA" />}
              />
              {callback2(httpAction.method) ? (
                <LabeledCheckbox
                  data-element-id="plugins-action-body-checkbox"
                  checked={!!httpAction.hasBody}
                  onChange={(event) => {
                    onFieldChange("hasBody", event.target.checked);
                  }}
                  disabled={isDisabled || readOnly}
                  labelClassName="text-sm"
                  label={<Trans id="KVJGUP" />}
                />
              ) : null}
              <LabeledCheckbox
                data-element-id="plugins-action-post-processing-checkbox"
                checked={!!httpAction.hasResultTransform}
                onChange={(event) => {
                  onFieldChange("hasResultTransform", event.target.checked);
                  event.target.checked &&
                    !httpAction.resultTransform &&
                    onFieldChange("resultTransform", {
                      engine: "jmes",
                      expression: "",
                    });
                }}
                disabled={isDisabled || readOnly}
                labelClassName="text-sm"
                label={<Trans id="QGP6it" />}
              />
            </WrappingRow>
            {httpAction.hasHeaders ? (
              <Stack space="2">
                <FormLabel as="div">
                  <Trans id="ArNNAV" />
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
                  <Trans id="yWOswz" />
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
                    <Trans id="dZjnSE" />
                  </FormLabel>
                  <Stack mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
                    <Trans id="Ffcffi" />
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
                    <Trans id="gF9SeK" />
                  </FormLabel>
                  <Stack mt="1" className={JoinClassNames(MUTED_TEXT_CLASS)}>
                    <Trans id="EuE1GI" />{" "}
                    <InlineLink
                      data-element-id="plugins-action-post-processing-docs-link"
                      href="/plugins-docs"
                      target="_blank"
                    >
                      <Trans id="zwWKhA" />
                    </InlineLink>
                  </Stack>
                </div>
                <Column
                  responsiveRow
                  align="stretch"
                  className="sm:items-start"
                  gap="3"
                >
                  <Stack noShrink fullWidth className="sm:w-64" space="2">
                    <FormLabel as="div">
                      <Trans id="k-M-xc" />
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
                  </Stack>
                  {httpAction.resultTransform?.engine === "jmes" ? (
                    <Stack fullWidth minZero space="2">
                      <FormLabel>
                        <Trans id="JToDwi" />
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
                        <Trans id="lHk6rb" />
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
                </Column>
              </Stack>
            ) : null}
          </Stack>
        </>
      )}
      {isChecked ? (
        <Stack space="2">
          <FormLabel as="div">
            <Trans id="cQfI46" />
          </FormLabel>
          <StyledTextarea
            data-element-id="plugins-action-test-variables-textarea"
            placeholder={`{
  "userID": "{userID}"
}`}
            rows={3}
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
            }}
            disabled={isDisabled}
          />
        </Stack>
      ) : null}
      <WrappingRow align="center" gapX="4" gapY="2">
        <ThemedButton
          data-element-id="plugins-action-test-button"
          onClick={() => {
            callback();
          }}
          type="submit"
          className="!text-sm"
          disabled={isDisabled}
        >
          {isDisabled ? (
            <LoadingSpinner className="w-4 h-4" />
          ) : (
            <ArrowRightIcon className="w-4 h-4" />
          )}
          <span>
            <Trans id="md0FZu" />
          </span>
        </ThemedButton>
        <LabeledCheckbox
          data-element-id="plugins-action-add-test-variables-checkbox"
          checked={isChecked}
          onChange={(event) => {
            setIsChecked(event.target.checked);
            event.target.checked &&
              !value &&
              setValue(
                JSON.stringify(
                  variables.reduce((accumulator, item) => {
                    accumulator[item] = "test value";
                    return accumulator;
                  }, {}),
                  null,
                  2,
                ),
              );
          }}
          disabled={isDisabled}
          labelClassName="text-sm"
          label={<Trans id="QfjSf_" />}
        />
      </WrappingRow>
      {state ? (
        <Stack space="2">
          {state.error ? (
            <RedSemiboldText>
              <Trans id="sCG3Yu" />
            </RedSemiboldText>
          ) : (
            <>
              <GreenSemiboldText>
                <Trans id="Wagt7O" />
                {" ("}
                <Trans
                  id="IPXOXm"
                  values={{
                    0: state.text?.length || 0,
                  }}
                />
                )
              </GreenSemiboldText>
            </>
          )}
          {state.error ? (
            <StyledTextarea
              data-element-id="plugins-action-test-result-textarea"
              rows={3}
              value={state?.error}
              readOnly={true}
            />
          ) : (
            <StyledTextarea
              data-element-id="plugins-action-test-result-textarea"
              rows={3}
              value={state?.text}
              readOnly={true}
            />
          )}
        </Stack>
      ) : null}
    </Stack>
  );
}
