import { useState } from "react";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { JsonEditorText } from "./JsonEditorText.tsx";

function isJsonObjectText(text: any) {
  try {
    const parsed = JSON.parse(text);
    if (typeof parsed != "object" || Array.isArray(parsed)) return false;
    return true;
  } catch (error) {
    return false;
  }
}

interface JsonEditorTextareaProps {
  defaultValue: boolean | string;
  onChange: (event: string | boolean) => void;
  jsonObjectOnly?: boolean;
}

export function JsonEditorTextarea({
  defaultValue,
  onChange,
  jsonObjectOnly = false,
}: JsonEditorTextareaProps) {
  const [inputText, setInputText] = useState(defaultValue);
  const hasChanges = inputText !== defaultValue;
  const isInputValid = !jsonObjectOnly || isJsonObjectText(inputText);
  return (
    <div>
      {hasChanges ? (
        <Stack textSize="xs" tone="warning" mb="1">
          <Trans id="ICsA6P" /* You have unsaved changes */ />
        </Stack>
      ) : null}
      {jsonObjectOnly && !isInputValid ? (
        <Stack textSize="xs" tone="error" mb="1">
          <Trans id="TlBnce" /* Content must be a valid JSON object */ />
        </Stack>
      ) : null}
      <JsonEditorText
        data-element-id="json-editor-textarea"
        type="text"
        placeholder={'{ "max_tokens": 1000 }'}
        hasChanges={hasChanges}
        value={inputText}
        autoComplete="off"
        onChange={(event) => setInputText(event.target.value)}
      />
      {hasChanges ? (
        <Row justify="start" gap="2" my="2">
          <ActionButton
            data-element-id="json-editor-save-button"
            onClick={() => {
              onChange(inputText);
            }}
            type="submit"
            variant="success"
            gap="2"
            padding="compact"
          >
            <span>
              <Trans id="tfDRzk" /* Save */ />
            </span>
          </ActionButton>
          <ActionButton
            data-element-id="json-editor-discard-button"
            onClick={() => {
              setInputText(defaultValue);
            }}
            type="submit"
            variant="danger"
            gap="2"
            padding="compact"
          >
            <span>
              <Trans id="bzSI52" /* Discard */ />
            </span>
          </ActionButton>
        </Row>
      ) : null}
    </div>
  );
}
