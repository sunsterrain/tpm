import { EndpointHeader } from "./EndpointHeader.jsx";
import { EndpointFields } from "./EndpointFields.jsx";

import { StyledTextarea } from "../../shared/ui/StyledTextarea.jsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";

import { INLINE_CODE_CLASS, CARD_BORDER_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { FormLabel } from "../../shared/ui/FormLabel.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Text } from "../../shared/ui/Text.jsx";
import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.jsx";
import { EndpointMethodBadge } from "./ui/EndpointMethodBadge.jsx";
import { GrowingTextColumn } from "../../shared/ui/text/GrowingTextColumn.jsx";

import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.jsx";
import { DynamicContextEndpointEditButton } from "./DynamicContextEndpointEditButton.jsx";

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
  const [isTesting, setIsTesting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  useMountEffect(() => {
    if (!endpoint.name) {
      setIsEditing(true);
    }
  });
  const testEndpoint = async () => {
    setIsTesting(true);
    setErrorMessage(null);
    try {
      const testOutcome = await testFunction({
        endpoint,
        variables: {
          chatID: "test-chat-id",
          characterID: "test-character-id",
          userID: "test-user-id",
          lastUserMessage: "This is a test message for Dynamic Context",
        },
      });
      setErrorMessage({
        error: "",
        text: testOutcome,
      });
    } catch (error) {
      console.log("endpoint error", error);
      setErrorMessage({
        error: error?.message,
      });
    }
    setIsTesting(false);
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
      <EndpointHeader
        endpoint={endpoint}
        setIsEditing={setIsEditing}
        disabled={disabled}
        onDelete={onDelete}
      />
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
          disabled={isTesting || disabled}
        />
      </Stack>
      <Stack space="2">
        <FormLabel as="div">
          <Trans id="rLpb3A" /* Context Source */ />
        </FormLabel>
        <PrefixedSelect
          data-element-id="dynamic-context-endpoint-source-select"
          disabled={isTesting || disabled}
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
            disabled={isTesting || disabled}
          />
        </Stack>
      ) : (
        <EndpointFields
          showLoadingSpinner={isTesting}
          disabled={disabled}
          endpoint={endpoint}
          onFieldChange={onFieldChange}
          renderMutedText={renderMutedText}
          testEndpoint={testEndpoint}
          errorMessage={errorMessage}
        />
      )}
    </Stack>
  ) : (
    <DynamicContextEndpointEditButton
      data-element-id="dynamic-context-endpoint-edit-button"
      data-element-key={endpoint.id}
      onClick={() => setIsEditing(true)}
      className={joinClassNames(CARD_BORDER_CLASS)}
    >
      {endpoint.source === "static" ? (
        <>
          <EndpointMethodBadge theme="default-light">
            <Trans id="xeiujy" /* Text */ />
          </EndpointMethodBadge>
          <GrowingTextColumn>
            <TruncatedTitle>{endpoint.name}</TruncatedTitle>
            <Text scale="xs" tone="soft" truncate>
              {(endpoint.staticContent || "").substring(0, 100)}
            </Text>
          </GrowingTextColumn>
        </>
      ) : (
        <>
          <EndpointMethodBadge theme="default-light">{endpoint.method}</EndpointMethodBadge>
          <GrowingTextColumn>
            <TruncatedTitle>{endpoint.name}</TruncatedTitle>
            <Text scale="xs" tone="soft" truncate>
              {endpoint.url}
            </Text>
          </GrowingTextColumn>
        </>
      )}
      <CollapsedChevron />
    </DynamicContextEndpointEditButton>
  );
}
