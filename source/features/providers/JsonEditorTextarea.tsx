import { useState } from "react";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { TextAreaField } from "../../shared/ui/TextAreaField.tsx";
import type { FieldProps } from "../../shared/ui/Field.tsx";

type JsonEditorTextProps = Omit<FieldProps, "hasChanges" | "value"> & {
  hasChanges: boolean;
  value?: any;
};

function JsonEditorText({ hasChanges, ...props }: JsonEditorTextProps) {
  return (
    <TextAreaField
      padding="rowTight"
      rounded="md"
      layout="none"
      fullWidth
      fill="zincDark"
      lifted
      bordered
      scaleSm="sm"
      disabledTone="gray"
      className={
        hasChanges
          ? "border-orange-500 dark:border-orange-900/20 focus:ring-orange-500 focus:border-orange-500 "
          : "border-gray-300 dark:border-white/20 focus:ring-blue-500 focus:border-blue-500 "
      }
      {...props}
    />
  );
}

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
