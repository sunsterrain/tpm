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
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { useMountEffect } from "../../ui/MountEffectHook.jsx";
import { endpointMethodOptions } from "../DynamicContextEndpointEditor.jsx";
import {
  INLINE_CODE_CLASS,
  CARD_BORDER_CLASS,
  DANGER_BUTTON_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { FormLabel } from "../../components/ui/FormLabel.jsx";
import { MutedText } from "../../components/ui/MutedText.jsx";
import { NeutralButton } from "../../components/ui/NeutralButton.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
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
  const { _ } = useLingui();
  const [isEditing, setIsEditing] = useState(false);
  const [showLoadingSpinner, setShowLoadingSpinner] = useState(false);
  const [state, setState] = useState(null);
  useMountEffect(() => {
    if (!endpoint.name) {
      setIsEditing(true);
    }
  });
  const testEndpoint = async () => {
    setShowLoadingSpinner(true);
    setState(null);
    try {
      const testFunctionResult = await testFunction({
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
    setShowLoadingSpinner(false);
  };
  const renderMutedText = () => (
    <MutedText>
      <Trans id="TJCWpw" /* Available variables */ />
      {":"}{" "}
      {[
        "lastUserMessage",
        "chatID",
        ...(hasCharacterIDVariable ? ["characterID"] : []),
        ...(hasUserIDVariable ? ["userID"] : []),
        ...(additionalVariables || []),
      ].map((item) => (
        <code
          className={joinClassNames(INLINE_CODE_CLASS, "mx-0.5")}
          key={item}
        >{`{${item}}`}</code>
      ))}
    </MutedText>
  );
  return isEditing ? (
    <Stack
      data-element-id="dynamic-context-endpoint-item"
      data-element-key={endpoint.id}
      space="4"
      padding="4"
      className={joinClassNames(CARD_BORDER_CLASS)}
    >
      <WrappingRow align="center" justify="between" gap="3">
        <Row gap="3" minZero>
          <ThemedBadge
            theme="default-light"
            className="dark:bg-white/10 dark:text-white"
          >
            {endpoint.source === "static"
              ? _({
                  id: "xeiujy" /* Text */,
                })
              : endpoint.method}
          </ThemedBadge>
          <Text scale="sm" weight="semibold" tone="strong" truncate>
            {endpoint.name}
          </Text>
        </Row>
        <WrappingRow align="center" gap="2">
          <NeutralButton
            data-element-id="dynamic-context-endpoint-collapse-button"
            type="button"
            onClick={() => {
              setIsEditing(false);
            }}
          >
            <ChevronUpIcon className="w-4 h-4" />
            <span>
              <Trans id="H86f9p" /* Collapse */ />
            </span>
          </NeutralButton>
          {disabled ? null : (
            <ConfirmationButton
              data-element-id="dynamic-context-endpoint-delete-button"
              onConfirmed={() => {
                onDelete();
              }}
              className={DANGER_BUTTON_CLASS}
              confirmText={() => (
                <>
                  <TrashIcon className="w-4 h-4" />
                  <span>
                    <Trans id="Aqw8Kb" /* Sure? */ />
                  </span>
                </>
              )}
            >
              <TrashIcon className="w-4 h-4" />
              <span>
                <Trans id="t_YqKh" /* Remove */ />
              </span>
            </ConfirmationButton>
          )}
        </WrappingRow>
      </WrappingRow>
      <Stack space="2">
        <FormLabel as="div">
          <Trans id="tbb3wK" /* Context Name */ />
        </FormLabel>
        <StyledTextInput
          data-element-id="dynamic-context-endpoint-name-input"
          placeholder={_({
            id: "L61QFT" /* Special instructions, latest data from API, etc. */,
          })}
          value={endpoint.name}
          onChange={(event) => {
            onFieldChange("name", event.target.value);
          }}
          disabled={showLoadingSpinner || disabled}
        />
      </Stack>
      <Stack space="2">
        <FormLabel as="div">
          <Trans id="rLpb3A" /* Context Source */ />
        </FormLabel>
        <PrefixedSelect
          data-element-id="dynamic-context-endpoint-source-select"
          disabled={showLoadingSpinner || disabled}
          value={endpoint.source}
          onChange={(event) => {
            onFieldChange("source", event.target.value);
          }}
          options={[
            {
              value: "http",
              label: _({
                id: "TUtaJT" /* Read from HTTP endpoint */,
              }),
            },
            {
              value: "static",
              label: _({
                id: "rj0ayr" /* Text prompt (with variables) */,
              }),
            },
          ]}
        />
      </Stack>
      {endpoint.source === "static" ? (
        <Stack space="2">
          {renderMutedText()}
          <StyledTextarea
            data-element-id="dynamic-context-endpoint-static-content-textarea"
            placeholder={_({
              id: "ZMHXQC" /* Enter your prompt here... */,
            })}
            rows={3}
            value={endpoint.staticContent}
            onChange={(event) => {
              onFieldChange("staticContent", event.target.value);
            }}
            disabled={showLoadingSpinner || disabled}
          />
        </Stack>
      ) : (
        <Stack space="4">
          <Column
            responsiveRow
            align="stretch"
            className="sm:items-end"
            gap="3"
          >
            <Stack noShrink fullWidth className="sm:w-40" space="2">
              <FormLabel as="div">
                <Trans id="bHXYoC" /* HTTP Method */ />
              </FormLabel>
              <PrefixedSelect
                data-element-id="dynamic-context-endpoint-method-select"
                disabled={showLoadingSpinner || disabled}
                value={endpoint.method}
                onChange={(event) => {
                  onFieldChange("method", event.target.value);
                }}
                options={endpointMethodOptions}
              />
            </Stack>
            <Stack fullWidth minZero space="2">
              <FormLabel as="div">
                <Trans id="T3juzf" /* Endpoint URL */ />
              </FormLabel>
              <StyledTextInput
                data-element-id="dynamic-context-endpoint-url-input"
                placeholder="https://yourapi.example.com/last-10-tweets.json"
                value={endpoint.url}
                onChange={(event) => {
                  onFieldChange("url", event.target.value);
                }}
                disabled={showLoadingSpinner || disabled}
              />
            </Stack>
          </Column>
          <Stack space="4">
            <WrappingRow align="center" gapX="6" gapY="2">
              <LabeledCheckbox
                data-element-id="dynamic-context-endpoint-cache-checkbox"
                checked={!!endpoint.enableCache}
                onChange={(event) => {
                  onFieldChange("enableCache", event.target.checked);
                }}
                disabled={showLoadingSpinner || disabled}
                labelClassName="text-sm"
                label={<Trans id="7PDSeD" /* Enable Cache */ />}
              />
              <LabeledCheckbox
                data-element-id="dynamic-context-endpoint-headers-checkbox"
                checked={!!endpoint.hasHeaders}
                onChange={(event) => {
                  onFieldChange("hasHeaders", event.target.checked);
                }}
                disabled={showLoadingSpinner || disabled}
                labelClassName="text-sm"
                label={<Trans id="Ghn0ZA" /* Add Request Headers */ />}
              />
              {endpoint.method === "POST" ? (
                <LabeledCheckbox
                  data-element-id="dynamic-context-endpoint-body-checkbox"
                  checked={!!endpoint.hasBody}
                  onChange={(event) => {
                    onFieldChange("hasBody", event.target.checked);
                  }}
                  disabled={showLoadingSpinner || disabled}
                  labelClassName="text-sm"
                  label={<Trans id="KVJGUP" /* Add Request Body */ />}
                />
              ) : null}
            </WrappingRow>
            {endpoint.method === "POST" && endpoint.hasBody ? (
              <Stack space="2">
                <FormLabel as="div">
                  <Trans id="yWOswz" /* Request Body (JSON) */ />
                </FormLabel>
                {renderMutedText()}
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
                  disabled={showLoadingSpinner || disabled}
                />
              </Stack>
            ) : null}
            {endpoint.hasHeaders ? (
              <Stack space="2">
                <FormLabel as="div">
                  <Trans id="ArNNAV" /* Request Headers (JSON) */ />
                </FormLabel>
                {renderMutedText()}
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
                  disabled={showLoadingSpinner || disabled}
                />
              </Stack>
            ) : null}
          </Stack>
          {endpoint.enableCache ? (
            <Column
              responsiveRow
              align="stretch"
              className="sm:items-end"
              gap="3"
            >
              <Stack fullWidth minZero space="2">
                <FormLabel as="div">
                  <Trans id="uL2j1y" /* Cache Refresh Policy */ />
                </FormLabel>
                <PrefixedSelect
                  data-element-id="dynamic-context-endpoint-cache-policy-select"
                  disabled={showLoadingSpinner || disabled}
                  value={endpoint.cacheRefreshPolicy}
                  onChange={(event) => {
                    onFieldChange("cacheRefreshPolicy", event.target.value);
                  }}
                  options={[
                    {
                      value: "REFRESH_NEVER",
                      label: _({
                        id: "PPDN8S" /* No refresh. Use until cache expires. */,
                      }),
                    },
                    {
                      value: "REFRESH_PER_CHAT",
                      label: _({
                        id: "PjpB64" /* Refresh once per chat (or when cache expires) */,
                      }),
                    },
                    {
                      value: "REFRESH_PER_MESSAGE",
                      label: _({
                        id: "rC5mbl" /* Refresh once per message (or when cache expires) */,
                      }),
                    },
                  ]}
                />
              </Stack>
              <Stack noShrink fullWidth className="sm:w-40" space="2">
                <FormLabel as="div">
                  <Trans id="KiUAH8" /* Cache Expire Time */ />
                </FormLabel>
                <PrefixedSelect
                  data-element-id="dynamic-context-endpoint-cache-duration-select"
                  disabled={showLoadingSpinner || disabled}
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
                      id: "M4fjIB" /* {0} hours */,
                      values: {
                        0: index + 1,
                      },
                    }),
                  }))}
                />
              </Stack>
            </Column>
          ) : null}
          <div>
            <ThemedButton
              data-element-id="dynamic-context-endpoint-test-button"
              onClick={() => {
                testEndpoint();
              }}
              type="submit"
              className="!text-sm"
              disabled={showLoadingSpinner || disabled}
            >
              {showLoadingSpinner ? (
                <LoadingSpinner className="w-4 h-4" />
              ) : (
                <ArrowRightIcon className="w-4 h-4" />
              )}
              <span>
                <Trans id="NFYITQ" /* Test Endpoint */ />
              </span>
            </ThemedButton>
          </div>
          {state ? (
            <Stack space="2">
              {state.error ? (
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
                        0: state.text?.length || 0,
                      }}
                    />
                    )
                  </GreenSemiboldText>
                  <MutedText>
                    <Trans
                      id="mIHRS_" /* Note: The content of the API response will be injected to the system prompt, keep your API... */
                    />
                  </MutedText>
                </>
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
      onClick={() => setIsEditing(true)}
      layout="row"
      fullWidth
      transition="colors"
      padding="wide"
      align="start"
      className={joinClassNames(
        "py-3 gap-3 hover:bg-slate-900/5 dark:hover:bg-white/10",
        CARD_BORDER_CLASS,
      )}
    >
      {endpoint.source === "static" ? (
        <>
          <ThemedBadge
            theme="default-light"
            className="shrink-0 dark:bg-white/10 dark:text-white"
          >
            <Trans id="xeiujy" /* Text */ />
          </ThemedBadge>
          <Text minZero grow flex className="flex-col">
            <Text scale="sm" weight="semibold" tone="strong" truncate>
              {endpoint.name}
            </Text>
            <Text scale="xs" tone="soft" truncate>
              {(endpoint.staticContent || "").substring(0, 100)}
            </Text>
          </Text>
        </>
      ) : (
        <>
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
        </>
      )}
      <ChevronRightIcon className="w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
    </Button>
  );
}
