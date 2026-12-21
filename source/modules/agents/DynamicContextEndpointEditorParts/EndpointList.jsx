import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LabeledCheckbox } from "../../ui/LabeledCheckbox.jsx";
import { StyledTextarea } from "../../ui/StyledTextarea.jsx";
import { PrefixedSelect } from "../../ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { ChevronUpIcon } from "../../icons/ChevronUpIcon.jsx";
import { ThemedBadge } from "../../ui/ThemedBadge.jsx";
import { JoinClassNames } from "../../ui/JoinClassNames.jsx";
import { MountEffectHook } from "../../ui/MountEffectHook.jsx";
import { endpointMethodOptions } from "../DynamicContextEndpointEditor.jsx";
import {
  MUTED_TEXT_CLASS,
  INLINE_CODE_CLASS,
  CARD_BORDER_CLASS,
  NEUTRAL_BUTTON_CLASS,
  DANGER_BUTTON_CLASS,
  FIELD_LABEL_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function EndpointList({
  onDelete,
  onFieldChange,
  hasUserIDVariable,
  endpoint,
  testFunction,
  hasCharacterIDVariable = true,
  disabled = false,
  additionalVariables,
}) {
  let { _: T } = useLingui(),
    [S, E] = React.useState(false),
    [H, D] = React.useState(false),
    [R, L] = React.useState(null);
  MountEffectHook(() => {
    endpoint.name || E(true);
  });
  let B = async () => {
      D(true);
      L(null);
      try {
        let e = await testFunction({
          endpoint,
          variables: {
            chatID: "test-chat-id",
            characterID: "test-character-id",
            userID: "test-user-id",
            lastUserMessage: "This is a test message for Dynamic Context",
          },
        });
        L({
          error: "",
          text: e,
        });
      } catch (error) {
        console.log("endpoint error", error);
        L({
          error: error?.message,
        });
      }
      D(false);
    },
    I = () => (
      <div className={MUTED_TEXT_CLASS}>
        <Trans id="TJCWpw" />
        {":"}{" "}
        {[
          "lastUserMessage",
          "chatID",
          ...(hasCharacterIDVariable ? ["characterID"] : []),
          ...(hasUserIDVariable ? ["userID"] : []),
          ...(additionalVariables || []),
        ].map((e) => (
          <code
            className={JoinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
            key={e}
          >{`{${e}}`}</code>
        ))}
      </div>
    );
  return S ? (
    <div
      data-element-id="dynamic-context-endpoint-item"
      data-element-key={endpoint.id}
      className={JoinClassNames(CARD_BORDER_CLASS, "p-4 space-y-4")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ThemedBadge
            theme="default-light"
            className="dark:bg-white/10 dark:text-white"
          >
            {"static" === endpoint.source
              ? T({
                  id: "xeiujy",
                })
              : endpoint.method}
          </ThemedBadge>
          <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
            {endpoint.name}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            data-element-id="dynamic-context-endpoint-collapse-button"
            type="button"
            onClick={() => {
              E(false);
            }}
            className={NEUTRAL_BUTTON_CLASS}
          >
            <ChevronUpIcon className="w-4 h-4" />
            <span>
              <Trans id="H86f9p" />
            </span>
          </button>
          {disabled ? null : (
            <ConfirmationButton
              data-element-id="dynamic-context-endpoint-delete-button"
              onConfirmed={() => {
                onDelete();
              }}
              className={DANGER_BUTTON_CLASS}
              confirmText={() => (
                <ReactJsxRuntime.Fragment>
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="Aqw8Kb" />
                  </span>
                </ReactJsxRuntime.Fragment>
              )}
            >
              <TrashIcon className="w-4 h-4" />
              <span>
                <Trans id="t_YqKh" />
              </span>
            </ConfirmationButton>
          )}
        </div>
      </div>
      <div className="space-y-2">
        <div className={FIELD_LABEL_CLASS}>
          <Trans id="tbb3wK" />
        </div>
        <StyledTextInput
          data-element-id="dynamic-context-endpoint-name-input"
          placeholder={T({
            id: "L61QFT",
          })}
          value={endpoint.name}
          onChange={(e) => {
            onFieldChange("name", e.target.value);
          }}
          disabled={H || disabled}
        />
      </div>
      <div className="space-y-2">
        <div className={FIELD_LABEL_CLASS}>
          <Trans id="rLpb3A" />
        </div>
        <PrefixedSelect
          data-element-id="dynamic-context-endpoint-source-select"
          disabled={H || disabled}
          value={endpoint.source}
          onChange={(e) => {
            onFieldChange("source", e.target.value);
          }}
          options={[
            {
              value: "http",
              label: T({
                id: "TUtaJT",
              }),
            },
            {
              value: "static",
              label: T({
                id: "rj0ayr",
              }),
            },
          ]}
        />
      </div>
      {"static" === endpoint.source ? (
        <div className="space-y-2">
          {I()}
          <StyledTextarea
            data-element-id="dynamic-context-endpoint-static-content-textarea"
            placeholder={T({
              id: "ZMHXQC",
            })}
            rows={3}
            value={endpoint.staticContent}
            onChange={(e) => {
              onFieldChange("staticContent", e.target.value);
            }}
            disabled={H || disabled}
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
            <div className="shrink-0 w-full sm:w-40 space-y-2">
              <div className={FIELD_LABEL_CLASS}>
                <Trans id="bHXYoC" />
              </div>
              <PrefixedSelect
                data-element-id="dynamic-context-endpoint-method-select"
                disabled={H || disabled}
                value={endpoint.method}
                onChange={(e) => {
                  onFieldChange("method", e.target.value);
                }}
                options={endpointMethodOptions}
              />
            </div>
            <div className="w-full min-w-0 space-y-2">
              <div className={FIELD_LABEL_CLASS}>
                <Trans id="T3juzf" />
              </div>
              <StyledTextInput
                data-element-id="dynamic-context-endpoint-url-input"
                placeholder="https://yourapi.example.com/last-10-tweets.json"
                value={endpoint.url}
                onChange={(e) => {
                  onFieldChange("url", e.target.value);
                }}
                disabled={H || disabled}
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <LabeledCheckbox
                data-element-id="dynamic-context-endpoint-cache-checkbox"
                checked={!!endpoint.enableCache}
                onChange={(e) => {
                  onFieldChange("enableCache", e.target.checked);
                }}
                disabled={H || disabled}
                labelClassName="text-sm"
                label={<Trans id="7PDSeD" />}
              />
              <LabeledCheckbox
                data-element-id="dynamic-context-endpoint-headers-checkbox"
                checked={!!endpoint.hasHeaders}
                onChange={(e) => {
                  onFieldChange("hasHeaders", e.target.checked);
                }}
                disabled={H || disabled}
                labelClassName="text-sm"
                label={<Trans id="Ghn0ZA" />}
              />
              {"POST" === endpoint.method ? (
                <LabeledCheckbox
                  data-element-id="dynamic-context-endpoint-body-checkbox"
                  checked={!!endpoint.hasBody}
                  onChange={(e) => {
                    onFieldChange("hasBody", e.target.checked);
                  }}
                  disabled={H || disabled}
                  labelClassName="text-sm"
                  label={<Trans id="KVJGUP" />}
                />
              ) : null}
            </div>
            {"POST" === endpoint.method && endpoint.hasBody ? (
              <div className="space-y-2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="yWOswz" />
                </div>
                {I()}
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-body-textarea"
                  placeholder={`{
  "userID": "{userID}"
}`}
                  rows={3}
                  value={endpoint.requestBody}
                  onChange={(e) => {
                    onFieldChange("requestBody", e.target.value);
                  }}
                  disabled={H || disabled}
                />
              </div>
            ) : null}
            {endpoint.hasHeaders ? (
              <div className="space-y-2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="ArNNAV" />
                </div>
                {I()}
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-headers-textarea"
                  placeholder={`{
  "Content-Type": "application/json"
}`}
                  rows={3}
                  value={endpoint.requestHeaders}
                  onChange={(e) => {
                    onFieldChange("requestHeaders", e.target.value);
                  }}
                  disabled={H || disabled}
                />
              </div>
            ) : null}
          </div>
          {endpoint.enableCache ? (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
              <div className="w-full min-w-0 space-y-2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="uL2j1y" />
                </div>
                <PrefixedSelect
                  data-element-id="dynamic-context-endpoint-cache-policy-select"
                  disabled={H || disabled}
                  value={endpoint.cacheRefreshPolicy}
                  onChange={(e) => {
                    onFieldChange("cacheRefreshPolicy", e.target.value);
                  }}
                  options={[
                    {
                      value: "REFRESH_NEVER",
                      label: T({
                        id: "PPDN8S",
                      }),
                    },
                    {
                      value: "REFRESH_PER_CHAT",
                      label: T({
                        id: "PjpB64",
                      }),
                    },
                    {
                      value: "REFRESH_PER_MESSAGE",
                      label: T({
                        id: "rC5mbl",
                      }),
                    },
                  ]}
                />
              </div>
              <div className="shrink-0 w-full sm:w-40 space-y-2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="KiUAH8" />
                </div>
                <PrefixedSelect
                  data-element-id="dynamic-context-endpoint-cache-duration-select"
                  disabled={H || disabled}
                  value={endpoint.cacheDurationHours}
                  onChange={(e) => {
                    onFieldChange("cacheDurationHours", Number(e.target.value));
                  }}
                  options={Array.from({
                    length: 24,
                  }).map((e, t) => ({
                    value: t + 1,
                    label: T({
                      id: "M4fjIB",
                      values: {
                        0: t + 1,
                      },
                    }),
                  }))}
                />
              </div>
            </div>
          ) : null}
          <div>
            <ThemedButton
              data-element-id="dynamic-context-endpoint-test-button"
              onClick={() => {
                B();
              }}
              type="submit"
              className="!text-sm"
              disabled={H || disabled}
            >
              {H ? (
                <LoadingSpinner className="w-4 h-4" />
              ) : (
                <ArrowRightIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="NFYITQ" />
              </span>
            </ThemedButton>
          </div>
          {R ? (
            <div className="space-y-2">
              {R.error ? (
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
                        0: R.text?.length || 0,
                      }}
                    />
                    )
                  </div>
                  <div className={MUTED_TEXT_CLASS}>
                    <Trans id="mIHRS_" />
                  </div>
                </ReactJsxRuntime.Fragment>
              )}
              {R.error ? (
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-test-error-textarea"
                  rows={3}
                  value={R?.error}
                  readOnly={true}
                />
              ) : (
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-test-result-textarea"
                  rows={3}
                  value={R?.text}
                  readOnly={true}
                />
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  ) : (
    <button
      data-element-id="dynamic-context-endpoint-edit-button"
      data-element-key={endpoint.id}
      onClick={() => E(true)}
      className={JoinClassNames(
        CARD_BORDER_CLASS,
        "w-full px-4 py-3 flex items-center gap-3 text-start hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors",
      )}
    >
      {"static" === endpoint.source ? (
        <ReactJsxRuntime.Fragment>
          <ThemedBadge
            theme="default-light"
            className="shrink-0 dark:bg-white/10 dark:text-white"
          >
            <Trans id="xeiujy" />
          </ThemedBadge>
          <span className="min-w-0 flex-1 flex flex-col">
            <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
              {endpoint.name}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {(endpoint.staticContent || "").substring(0, 100)}
            </span>
          </span>
        </ReactJsxRuntime.Fragment>
      ) : (
        <ReactJsxRuntime.Fragment>
          <ThemedBadge
            theme="default-light"
            className="shrink-0 dark:bg-white/10 dark:text-white"
          >
            {endpoint.method}
          </ThemedBadge>
          <span className="min-w-0 flex-1 flex flex-col">
            <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
              {endpoint.name}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {endpoint.url}
            </span>
          </span>
        </ReactJsxRuntime.Fragment>
      )}
      <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
    </button>
  );
}
