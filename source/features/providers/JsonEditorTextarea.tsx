import { useState } from "react";
import { Trans } from "@lingui/react";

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
      className={`px-3 py-1.5 rounded-md w-full dark:bg-zinc-700 shadow-sm border sm:text-sm disabled:text-gray-500 ${
        hasChanges
          ? "border-orange-500 dark:border-orange-900/20 focus:ring-orange-500 focus:border-orange-500 "
          : "border-gray-300 dark:border-white/20 focus:ring-blue-500 focus:border-blue-500 "
      }`}
      layout="none"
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
        <div className="text-xs text-orange-500 mb-1">
          <Trans id="You have unsaved changes" />
        </div>
      ) : null}
      {jsonObjectOnly && !isInputValid ? (
        <div className="text-xs text-red-500 mb-1">
          <Trans id="Content must be a valid JSON object" />
        </div>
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
        <div className="flex items-center justify-start gap-2 my-2">
          <ActionButton
            data-element-id="json-editor-save-button"
            onClick={() => {
              onChange(inputText);
            }}
            type="submit"
            variant="success"
            className="gap-2"
            padding="compact"
          >
            <span>
              <Trans id="Save" />
            </span>
          </ActionButton>
          <ActionButton
            data-element-id="json-editor-discard-button"
            onClick={() => {
              setInputText(defaultValue);
            }}
            type="submit"
            variant="danger"
            className="gap-2"
            padding="compact"
          >
            <span>
              <Trans id="Discard" />
            </span>
          </ActionButton>
        </div>
      ) : null}
    </div>
  );
}
