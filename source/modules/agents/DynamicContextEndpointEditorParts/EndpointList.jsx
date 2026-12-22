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
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { RedSemiboldText } from "../../components/common/RedSemiboldText.jsx";
import { GreenSemiboldText } from "../../components/common/GreenSemiboldText.jsx";
import { Button } from "../../components/ui/Button.jsx";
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
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [state, setState] = React.useState(null);
  MountEffectHook(() => {
    endpoint.name || setFlag(true);
  });
  let callback = async () => {
      setFlag2(true);
      setState(null);
      try {
        let testFunctionResult = await testFunction({
          endpoint,
          variables: {
            chatID: "test-chat-id",
            characterID: "test-character-id",
            userID: "test-user-id",
            lastUserMessage: "This is a test message for Dynamic Context",
          },
        });
        setState({
          error: "",
          text: testFunctionResult,
        });
      } catch (error) {
        console.log("endpoint error", error);
        setState({
          error: error?.message,
        });
      }
      setFlag2(false);
    },
    callback2 = () => (
      <div className={MUTED_TEXT_CLASS}>
        <Trans id="TJCWpw" />
        {":"}{" "}
        {[
          "lastUserMessage",
          "chatID",
          ...(hasCharacterIDVariable ? ["characterID"] : []),
          ...(hasUserIDVariable ? ["userID"] : []),
          ...(additionalVariables || []),
        ].map((item) => (
          <code
            className={JoinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
            key={item}
          >{`{${item}}`}</code>
        ))}
      </div>
    );
  return flag ? (
    <Stack
      data-element-id="dynamic-context-endpoint-item"
      data-element-key={endpoint.id}
      space="4"
      padding="4"
      className={JoinClassNames(CARD_BORDER_CLASS)}
    >
      <Stack layout="wrap" align="center" justify="between" gap="3">
        <Stack layout="row" align="center" gap="3" minZero>
          <ThemedBadge
            theme="default-light"
            className="dark:bg-white/10 dark:text-white"
          >
            {endpoint.source === "static"
              ? _({
                  id: "xeiujy",
                })
              : endpoint.method}
          </ThemedBadge>
          <Text scale="sm" weight="semibold" tone="strong" truncate>
            {endpoint.name}
          </Text>
        </Stack>
        <Stack layout="wrap" align="center" gap="2">
          <button
            data-element-id="dynamic-context-endpoint-collapse-button"
            type="button"
            onClick={() => {
              setFlag(false);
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
        </Stack>
      </Stack>
      <Stack space="2">
        <div className={FIELD_LABEL_CLASS}>
          <Trans id="tbb3wK" />
        </div>
        <StyledTextInput
          data-element-id="dynamic-context-endpoint-name-input"
          placeholder={_({
            id: "L61QFT",
          })}
          value={endpoint.name}
          onChange={(event) => {
            onFieldChange("name", event.target.value);
          }}
          disabled={flag2 || disabled}
        />
      </Stack>
      <Stack space="2">
        <div className={FIELD_LABEL_CLASS}>
          <Trans id="rLpb3A" />
        </div>
        <PrefixedSelect
          data-element-id="dynamic-context-endpoint-source-select"
          disabled={flag2 || disabled}
          value={endpoint.source}
          onChange={(event) => {
            onFieldChange("source", event.target.value);
          }}
          options={[
            {
              value: "http",
              label: _({
                id: "TUtaJT",
              }),
            },
            {
              value: "static",
              label: _({
                id: "rj0ayr",
              }),
            },
          ]}
        />
      </Stack>
      {endpoint.source === "static" ? (
        <Stack space="2">
          {callback2()}
          <StyledTextarea
            data-element-id="dynamic-context-endpoint-static-content-textarea"
            placeholder={_({
              id: "ZMHXQC",
            })}
            rows={3}
            value={endpoint.staticContent}
            onChange={(event) => {
              onFieldChange("staticContent", event.target.value);
            }}
            disabled={flag2 || disabled}
          />
        </Stack>
      ) : (
        <Stack space="4">
          <Stack
            layout="column"
            responsiveRow
            align="stretch"
            className="sm:items-end"
            gap="3"
          >
            <Stack noShrink fullWidth className="sm:w-40" space="2">
              <div className={FIELD_LABEL_CLASS}>
                <Trans id="bHXYoC" />
              </div>
              <PrefixedSelect
                data-element-id="dynamic-context-endpoint-method-select"
                disabled={flag2 || disabled}
                value={endpoint.method}
                onChange={(event) => {
                  onFieldChange("method", event.target.value);
                }}
                options={endpointMethodOptions}
              />
            </Stack>
            <Stack fullWidth minZero space="2">
              <div className={FIELD_LABEL_CLASS}>
                <Trans id="T3juzf" />
              </div>
              <StyledTextInput
                data-element-id="dynamic-context-endpoint-url-input"
                placeholder="https://yourapi.example.com/last-10-tweets.json"
                value={endpoint.url}
                onChange={(event) => {
                  onFieldChange("url", event.target.value);
                }}
                disabled={flag2 || disabled}
              />
            </Stack>
          </Stack>
          <Stack space="4">
            <Stack layout="wrap" align="center" gapX="6" gapY="2">
              <LabeledCheckbox
                data-element-id="dynamic-context-endpoint-cache-checkbox"
                checked={!!endpoint.enableCache}
                onChange={(event) => {
                  onFieldChange("enableCache", event.target.checked);
                }}
                disabled={flag2 || disabled}
                labelClassName="text-sm"
                label={<Trans id="7PDSeD" />}
              />
              <LabeledCheckbox
                data-element-id="dynamic-context-endpoint-headers-checkbox"
                checked={!!endpoint.hasHeaders}
                onChange={(event) => {
                  onFieldChange("hasHeaders", event.target.checked);
                }}
                disabled={flag2 || disabled}
                labelClassName="text-sm"
                label={<Trans id="Ghn0ZA" />}
              />
              {endpoint.method === "POST" ? (
                <LabeledCheckbox
                  data-element-id="dynamic-context-endpoint-body-checkbox"
                  checked={!!endpoint.hasBody}
                  onChange={(event) => {
                    onFieldChange("hasBody", event.target.checked);
                  }}
                  disabled={flag2 || disabled}
                  labelClassName="text-sm"
                  label={<Trans id="KVJGUP" />}
                />
              ) : null}
            </Stack>
            {endpoint.method === "POST" && endpoint.hasBody ? (
              <Stack space="2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="yWOswz" />
                </div>
                {callback2()}
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-body-textarea"
                  placeholder={`{
  "userID": "{userID}"
}`}
                  rows={3}
                  value={endpoint.requestBody}
                  onChange={(event) => {
                    onFieldChange("requestBody", event.target.value);
                  }}
                  disabled={flag2 || disabled}
                />
              </Stack>
            ) : null}
            {endpoint.hasHeaders ? (
              <Stack space="2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="ArNNAV" />
                </div>
                {callback2()}
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-headers-textarea"
                  placeholder={`{
  "Content-Type": "application/json"
}`}
                  rows={3}
                  value={endpoint.requestHeaders}
                  onChange={(event) => {
                    onFieldChange("requestHeaders", event.target.value);
                  }}
                  disabled={flag2 || disabled}
                />
              </Stack>
            ) : null}
          </Stack>
          {endpoint.enableCache ? (
            <Stack
              layout="column"
              responsiveRow
              align="stretch"
              className="sm:items-end"
              gap="3"
            >
              <Stack fullWidth minZero space="2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="uL2j1y" />
                </div>
                <PrefixedSelect
                  data-element-id="dynamic-context-endpoint-cache-policy-select"
                  disabled={flag2 || disabled}
                  value={endpoint.cacheRefreshPolicy}
                  onChange={(event) => {
                    onFieldChange("cacheRefreshPolicy", event.target.value);
                  }}
                  options={[
                    {
                      value: "REFRESH_NEVER",
                      label: _({
                        id: "PPDN8S",
                      }),
                    },
                    {
                      value: "REFRESH_PER_CHAT",
                      label: _({
                        id: "PjpB64",
                      }),
                    },
                    {
                      value: "REFRESH_PER_MESSAGE",
                      label: _({
                        id: "rC5mbl",
                      }),
                    },
                  ]}
                />
              </Stack>
              <Stack noShrink fullWidth className="sm:w-40" space="2">
                <div className={FIELD_LABEL_CLASS}>
                  <Trans id="KiUAH8" />
                </div>
                <PrefixedSelect
                  data-element-id="dynamic-context-endpoint-cache-duration-select"
                  disabled={flag2 || disabled}
                  value={endpoint.cacheDurationHours}
                  onChange={(event) => {
                    onFieldChange(
                      "cacheDurationHours",
                      Number(event.target.value),
                    );
                  }}
                  options={Array.from({
                    length: 24,
                  }).map((item, index) => ({
                    value: index + 1,
                    label: _({
                      id: "M4fjIB",
                      values: {
                        0: index + 1,
                      },
                    }),
                  }))}
                />
              </Stack>
            </Stack>
          ) : null}
          <div>
            <ThemedButton
              data-element-id="dynamic-context-endpoint-test-button"
              onClick={() => {
                callback();
              }}
              type="submit"
              className="!text-sm"
              disabled={flag2 || disabled}
            >
              {flag2 ? (
                <LoadingSpinner className="w-4 h-4" />
              ) : (
                <ArrowRightIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="NFYITQ" />
              </span>
            </ThemedButton>
          </div>
          {state ? (
            <Stack space="2">
              {state.error ? (
                <RedSemiboldText>
                  <Trans id="sCG3Yu" />
                </RedSemiboldText>
              ) : (
                <ReactJsxRuntime.Fragment>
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
                  <div className={MUTED_TEXT_CLASS}>
                    <Trans id="mIHRS_" />
                  </div>
                </ReactJsxRuntime.Fragment>
              )}
              {state.error ? (
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-test-error-textarea"
                  rows={3}
                  value={state?.error}
                  readOnly={true}
                />
              ) : (
                <StyledTextarea
                  data-element-id="dynamic-context-endpoint-test-result-textarea"
                  rows={3}
                  value={state?.text}
                  readOnly={true}
                />
              )}
            </Stack>
          ) : null}
        </Stack>
      )}
    </Stack>
  ) : (
    <Button
      data-element-id="dynamic-context-endpoint-edit-button"
      data-element-key={endpoint.id}
      onClick={() => setFlag(true)}
      layout="row"
      fullWidth
      transition="colors"
      padding="wide"
      align="start"
      className={JoinClassNames(
        "py-3 gap-3 hover:bg-slate-900/5 dark:hover:bg-white/10",
        CARD_BORDER_CLASS,
      )}
    >
      {endpoint.source === "static" ? (
        <ReactJsxRuntime.Fragment>
          <ThemedBadge
            theme="default-light"
            className="shrink-0 dark:bg-white/10 dark:text-white"
          >
            <Trans id="xeiujy" />
          </ThemedBadge>
          <Text minZero grow flex className="flex-col">
            <Text scale="sm" weight="semibold" tone="strong" truncate>
              {endpoint.name}
            </Text>
            <Text scale="xs" tone="soft" truncate>
              {(endpoint.staticContent || "").substring(0, 100)}
            </Text>
          </Text>
        </ReactJsxRuntime.Fragment>
      ) : (
        <ReactJsxRuntime.Fragment>
          <ThemedBadge
            theme="default-light"
            className="shrink-0 dark:bg-white/10 dark:text-white"
          >
            {endpoint.method}
          </ThemedBadge>
          <Text minZero grow flex className="flex-col">
            <Text scale="sm" weight="semibold" tone="strong" truncate>
              {endpoint.name}
            </Text>
            <Text scale="xs" tone="soft" truncate>
              {endpoint.url}
            </Text>
          </Text>
        </ReactJsxRuntime.Fragment>
      )}
      <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
    </Button>
  );
}
