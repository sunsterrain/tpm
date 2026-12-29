import { EndpointHeader } from "./EndpointHeader.tsx";
import { EndpointFields } from "./EndpointFields.tsx";

import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";

import { FormLabel } from "../../shared/ui/FormLabel.tsx";
import { MutedText } from "../../shared/ui/MutedText.tsx";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Text } from "../../shared/ui/Text.tsx";
import { CollapsedChevron } from "../../shared/ui/icons/CollapsedChevron.tsx";
import { EndpointMethodBadge } from "./ui/EndpointMethodBadge.tsx";
import { GrowingTextColumn } from "../../shared/ui/text/GrowingTextColumn.tsx";

import { TruncatedTitle } from "../../shared/ui/text/TruncatedTitle.tsx";
import { DynamicContextEndpointEditButton } from "./DynamicContextEndpointEditButton.tsx";
import type { DynamicContextEndpoint } from "../../shared/types";

interface EndpointListProps {
  onDelete: () => void;
  onFieldChange: (event: string, fieldValue: string | number) => void;
  isOrgAdmin: boolean | undefined;
  endpoint: DynamicContextEndpoint;
  testFunction: any;
  hasCharacterIDVariable?: boolean;
  disabled?: boolean;
  additionalVariables: any;
}

export function EndpointList({
  onDelete,
  onFieldChange,
  isOrgAdmin,
  endpoint,
  testFunction,
  hasCharacterIDVariable = true,
  disabled = false,
  additionalVariables,
}: EndpointListProps) {
  const { _ } = useLingui();
  const [isEditing, setIsEditing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<
    { error: string; text: any } | { error: any } | null | undefined
  >(null);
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
    } catch (error: any) {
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
        ...(isOrgAdmin ? ["userID"] : []),
        ...(additionalVariables || []),
      ].map((item) => (
        <Text as="code" look="inlineCode" mx="0.5" key={item}>{`{${item}}`}</Text>
      ))}
    </MutedText>
  );
  return isEditing ? (
    <Stack
      data-element-id="dynamic-context-endpoint-item"
      data-element-key={endpoint.id}
      space="4"
      padding="4"
      surface="borderedCard"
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
      line="slateGlass"
      rounded="xl"
      border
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
