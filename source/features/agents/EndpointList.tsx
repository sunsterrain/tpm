import { EndpointHeader } from "./EndpointHeader.tsx";
import { EndpointFields } from "./EndpointFields.tsx";

import { StyledTextarea } from "../../shared/ui/StyledTextarea.tsx";
import { PrefixedSelect } from "../../shared/ui/PrefixedSelect.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";

import { FormLabel } from "../../shared/ui/FormLabel.tsx";

import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";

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
  const { _: translate } = useLingui();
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
    <div className="text-sm text-slate-600 dark:text-slate-400">
      <Trans id="Available variables" />
      {":"}{" "}
      {[
        "lastUserMessage",
        "chatID",
        ...(hasCharacterIDVariable ? ["characterID"] : []),
        ...(isOrgAdmin ? ["userID"] : []),
        ...(additionalVariables || []),
      ].map((item) => (
        <code
          className="rounded bg-slate-900/10 dark:bg-white/10 px-1 py-0.5 text-xs mx-0.5"
          key={item}
        >{`{${item}}`}</code>
      ))}
    </div>
  );
  return isEditing ? (
    <div
      data-element-id="dynamic-context-endpoint-item"
      data-element-key={endpoint.id}
      className="space-y-4 p-4 rounded-xl border border-slate-200 dark:border-white/10"
    >
      <EndpointHeader
        endpoint={endpoint}
        setIsEditing={setIsEditing}
        disabled={disabled}
        onDelete={onDelete}
      />
      <div className="space-y-2">
        <FormLabel as="div">
          <Trans id="Context Name" />
        </FormLabel>
        <StyledTextInput
          data-element-id="dynamic-context-endpoint-name-input"
          placeholder={translate("Special instructions, latest data from API, etc.")}
          value={endpoint.name}
          onChange={(event) => {
            onFieldChange("name", event.target.value);
          }}
          disabled={isTesting || disabled}
        />
      </div>
      <div className="space-y-2">
        <FormLabel as="div">
          <Trans id="Context Source" />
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
              label: translate("Read from HTTP endpoint"),
            },
            {
              value: "static",
              label: translate("Text prompt (with variables)"),
            },
          ]}
        />
      </div>
      {endpoint.source === "static" ? (
        <div className="space-y-2">
          {renderMutedText()}
          <StyledTextarea
            data-element-id="dynamic-context-endpoint-static-content-textarea"
            placeholder={translate("Enter your prompt here...")}
            rows={3}
            value={endpoint.staticContent}
            onChange={(event) => {
              onFieldChange("staticContent", event.target.value);
            }}
            disabled={isTesting || disabled}
          />
        </div>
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
    </div>
  ) : (
    <DynamicContextEndpointEditButton
      data-element-id="dynamic-context-endpoint-edit-button"
      data-element-key={endpoint.id}
      onClick={() => setIsEditing(true)}
      className="border-slate-200 dark:border-white/10 rounded-xl border"
    >
      {endpoint.source === "static" ? (
        <>
          <EndpointMethodBadge theme="default-light">
            <Trans id="Text" />
          </EndpointMethodBadge>
          <GrowingTextColumn>
            <TruncatedTitle>{endpoint.name}</TruncatedTitle>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {(endpoint.staticContent || "").substring(0, 100)}
            </span>
          </GrowingTextColumn>
        </>
      ) : (
        <>
          <EndpointMethodBadge theme="default-light">{endpoint.method}</EndpointMethodBadge>
          <GrowingTextColumn>
            <TruncatedTitle>{endpoint.name}</TruncatedTitle>
            <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {endpoint.url}
            </span>
          </GrowingTextColumn>
        </>
      )}
      <CollapsedChevron />
    </DynamicContextEndpointEditButton>
  );
}
