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
  INLINE_LINK_CLASS,
  FIELD_LABEL_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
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
    [O, C] = React.useState(false),
    [S, P] = React.useState(null),
    [T, A] = React.useState(false),
    [E, L] = React.useState(""),
    I = async () => {
      C(true);
      P(null);
      if (
        E &&
        !(function (e) {
          try {
            let t = JSON.parse(e);
            return "object" == typeof t && null !== t && !Array.isArray(t);
          } catch {
            return false;
          }
        })(E)
      ) {
        C(false);
        P({
          error: _({
            id: "ECmZ6p",
          }),
        });
        return;
      }
      try {
        let e = await testFunction(httpAction, E ? JSON.parse(E) : void 0);
        P({
          error: "",
          text: e,
        });
      } catch (error) {
        console.log("httpAction error", error);
        P({
          error: handleI18nMessage({
            i18n,
            message: error?.message,
          }),
        });
      }
      C(false);
    },
    U = (e) => ["POST", "PUT", "PATCH"].includes(e);
  return (
    <div className={JoinClassNames(CARD_BORDER_CLASS, "p-4 space-y-4")}>
      <div className={MUTED_TEXT_CLASS}>
        <div>
          <Trans id="TJCWpw" />
          {":"}{" "}
          {variables.length
            ? variables.map((e) => (
                <code
                  className={JoinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
                  key={e}
                >{`{${e}}`}</code>
              ))
            : _({
                id: "DzGwzA",
              })}
          {"."} <Trans id="2kRU2j" />{" "}
          <a
            data-element-id="plugins-action-variables-docs-link"
            href="/plugins-docs"
            target="_blank"
            className={INLINE_LINK_CLASS}
          >
            <Trans id="zwWKhA" />
          </a>
        </div>
      </div>
      {hideDetails ? null : (
        <ReactJsxRuntime.Fragment>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
            <div className="shrink-0 w-full sm:w-40 space-y-2">
              <div className={FIELD_LABEL_CLASS}>
                <Trans id="bHXYoC" />
              </div>
              <PrefixedSelect
                data-element-id="plugins-action-method-select"
                disabled={O || readOnly}
                value={httpAction.method}
                onChange={(e) => {
                  onFieldChange("method", e.target.value);
                  !U(e.target.value) &&
                    httpAction.hasBody &&
                    onFieldChange("hasBody", false);
                }}
                options={httpMethodOptions}
              />
            </div>
            <div className="w-full min-w-0 space-y-2">
              <div className={FIELD_LABEL_CLASS}>
                <Trans id="T3juzf" />
              </div>
              <StyledTextInput
                data-element-id="plugins-action-url-input"
                dir="ltr"
                placeholder="https://yourapi.example.com/last-10-tweets.json"
                value={httpAction.url}
                onChange={(e) => {
                  onFieldChange("url", e.target.value);
                }}
                disabled={O || readOnly}
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <LabeledCheckbox
                data-element-id="plugins-action-headers-checkbox"
                checked={!!httpAction.hasHeaders}
                onChange={(e) => {
                  onFieldChange("hasHeaders", e.target.checked);
                }}
                disabled={O || readOnly}
                labelClassName="text-sm"
                label={<Trans id="Ghn0ZA" />}
              />
              {U(httpAction.method) ? (
                <LabeledCheckbox
                  data-element-id="plugins-action-body-checkbox"
                  checked={!!httpAction.hasBody}
                  onChange={(e) => {
                    onFieldChange("hasBody", e.target.checked);
                  }}
                  disabled={O || readOnly}
                  labelClassName="text-sm"
                  label={<Trans id="KVJGUP" />}
                />
              ) : null}
              <LabeledCheckbox
                data-element-id="plugins-action-post-processing-checkbox"
                checked={!!httpAction.hasResultTransform}
                onChange={(e) => {
                  onFieldChange("hasResultTransform", e.target.checked);
                  e.target.checked &&
                    !httpAction.resultTransform &&
                    onFieldChange("resultTransform", {
                      engine: "jmes",
                      expression: "",
                    });
                }}
                disabled={O || readOnly}
                labelClassName="text-sm"
                label={<Trans id="QGP6it" />}
              />
            </div>
            {httpAction.hasHeaders ? (
              <div className="space-y-2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="ArNNAV" />
                </div>
                <StyledTextarea
                  data-element-id="plugins-action-headers-textarea"
                  placeholder={`{
  "Content-Type": "application/json"
}`}
                  rows={3}
                  value={httpAction.requestHeaders}
                  onChange={(e) => {
                    onFieldChange("requestHeaders", e.target.value);
                  }}
                  disabled={O || readOnly}
                />
              </div>
            ) : null}
            {httpAction.hasBody ? (
              <div className="space-y-2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="yWOswz" />
                </div>
                <StyledTextarea
                  data-element-id="plugins-action-body-textarea"
                  placeholder={`{
  "userID": "{userID}"
}`}
                  rows={3}
                  value={httpAction.requestBody}
                  onChange={(e) => {
                    onFieldChange("requestBody", e.target.value);
                  }}
                  disabled={O || readOnly}
                />
              </div>
            ) : null}
            {httpAction.hasBody ? (
              <div className="space-y-2">
                <div>
                  <div className={FIELD_LABEL_CLASS}>
                    <Trans id="dZjnSE" />
                  </div>
                  <div className={JoinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                    <Trans id="Ffcffi" />
                  </div>
                </div>
                <PrefixedSelect
                  data-element-id="plugins-action-body-format-select"
                  value={httpAction.requestBodyFormat || "json"}
                  onChange={(e) => {
                    onFieldChange("requestBodyFormat", e.target.value);
                  }}
                  disabled={O || readOnly}
                  options={requestBodyFormatOptions}
                />
              </div>
            ) : null}
            {httpAction.hasResultTransform ? (
              <div className="space-y-2">
                <div>
                  <div className={FIELD_LABEL_CLASS}>
                    <Trans id="gF9SeK" />
                  </div>
                  <div className={JoinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                    <Trans id="EuE1GI" />{" "}
                    <a
                      data-element-id="plugins-action-post-processing-docs-link"
                      className={INLINE_LINK_CLASS}
                      href="/plugins-docs"
                      target="_blank"
                    >
                      <Trans id="zwWKhA" />
                    </a>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-start gap-3">
                  <div className="shrink-0 w-full sm:w-64 space-y-2">
                    <div className={FIELD_LABEL_CLASS}>
                      <Trans id="k-M-xc" />
                    </div>
                    <PrefixedSelect
                      data-element-id="plugins-action-engine-select"
                      disabled={O || readOnly}
                      value={httpAction.resultTransform?.engine}
                      onChange={(e) => {
                        onFieldChange("resultTransform", {
                          ...(httpAction.resultTransform || {}),
                          engine: e.target.value,
                        });
                      }}
                      options={responseTransformOptions.map((e) => ({
                        ...e,
                        label: i18n._(e.label),
                      }))}
                    />
                  </div>
                  {httpAction.resultTransform?.engine === "jmes" ? (
                    <div className="w-full min-w-0 space-y-2">
                      <label className={FIELD_LABEL_CLASS}>
                        <Trans id="JToDwi" />
                      </label>
                      <StyledTextInput
                        data-element-id="plugins-action-expression-input"
                        placeholder="locations[?state == 'WA'].name | sort(@) | {WashingtonCities: join(', ', @)}"
                        value={httpAction.resultTransform?.expression}
                        onChange={(e) => {
                          onFieldChange("resultTransform", {
                            ...(httpAction.resultTransform || {}),
                            expression: e.target.value,
                          });
                        }}
                        disabled={O || readOnly}
                      />
                    </div>
                  ) : httpAction.resultTransform?.engine === "handlebars" ? (
                    <div className="w-full min-w-0 space-y-2">
                      <label className={FIELD_LABEL_CLASS}>
                        <Trans id="lHk6rb" />
                      </label>
                      <StyledTextarea
                        data-element-id="plugins-action-template-textarea"
                        rows={3}
                        placeholder="<p>{{firstname}} {{lastname}}</p>"
                        value={httpAction.resultTransform?.templateString}
                        onChange={(e) => {
                          onFieldChange("resultTransform", {
                            ...(httpAction.resultTransform || {}),
                            templateString: e.target.value,
                          });
                        }}
                        disabled={O || readOnly}
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </ReactJsxRuntime.Fragment>
      )}
      {T ? (
        <div className="space-y-2">
          <div className={FIELD_LABEL_CLASS}>
            <Trans id="cQfI46" />
          </div>
          <StyledTextarea
            data-element-id="plugins-action-test-variables-textarea"
            placeholder={`{
  "userID": "{userID}"
}`}
            rows={3}
            value={E}
            onChange={(e) => {
              L(e.target.value);
            }}
            disabled={O}
          />
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <ThemedButton
          data-element-id="plugins-action-test-button"
          onClick={() => {
            I();
          }}
          type="submit"
          className="!text-sm"
          disabled={O}
        >
          {O ? (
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
          checked={T}
          onChange={(e) => {
            A(e.target.checked);
            e.target.checked &&
              !E &&
              L(
                JSON.stringify(
                  variables.reduce((e, t) => {
                    e[t] = "test value";
                    return e;
                  }, {}),
                  null,
                  2,
                ),
              );
          }}
          disabled={O}
          labelClassName="text-sm"
          label={<Trans id="QfjSf_" />}
        />
      </div>
      {S ? (
        <div className="space-y-2">
          {S.error ? (
            <div className="text-sm font-semibold text-red-600 dark:text-red-400">
              <Trans id="sCG3Yu" />
            </div>
          ) : (
            <ReactJsxRuntime.Fragment>
              <div className="text-sm font-semibold text-green-600 dark:text-green-400">
                <Trans id="Wagt7O" />
                {" ("}
                <Trans
                  id="IPXOXm"
                  values={{
                    0: S.text?.length || 0,
                  }}
                />
                )
              </div>
            </ReactJsxRuntime.Fragment>
          )}
          {S.error ? (
            <StyledTextarea
              data-element-id="plugins-action-test-result-textarea"
              rows={3}
              value={S?.error}
              readOnly={true}
            />
          ) : (
            <StyledTextarea
              data-element-id="plugins-action-test-result-textarea"
              rows={3}
              value={S?.text}
              readOnly={true}
            />
          )}
        </div>
      ) : null}
    </div>
  );
}
