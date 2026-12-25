import { useState } from "react";
import "../ModelParametersEditor.jsx";
import "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { ActionButton } from "../../components/ui/ActionButton.jsx";
import { TextAreaField } from "../../components/ui/TextAreaField.jsx";
export function JsonEditorTextarea({
  defaultValue,
  onChange,
  jsonObjectOnly = false,
}) {
  const [defaultValue2, setDefaultValue2] = useState(defaultValue);
  const matches = defaultValue2 !== defaultValue;
  const isMissing =
    !jsonObjectOnly ||
    (() => {
      try {
        const parsed = JSON.parse(defaultValue2);
        if (typeof parsed != "object" || Array.isArray(parsed)) return false;
        return true;
      } catch (error) {
        return false;
      }
    })();
  return (
    <div>
      {matches ? (
        <Stack textSize="xs" tone="warning" mb="1">
          <Trans id="ICsA6P" /* You have unsaved changes */ />
        </Stack>
      ) : null}
      {jsonObjectOnly && !isMissing ? (
        <Stack textSize="xs" tone="error" mb="1">
          <Trans id="TlBnce" /* Content must be a valid JSON object */ />
        </Stack>
      ) : null}
      <TextAreaField
        data-element-id="json-editor-textarea"
        type="text"
        placeholder={'{ "max_tokens": 1000 }'}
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
          matches
            ? "border-orange-500 dark:border-orange-900/20 focus:ring-orange-500 focus:border-orange-500 "
            : "border-gray-300 dark:border-white/20 focus:ring-blue-500 focus:border-blue-500 "
        }
        value={defaultValue2}
        autoComplete="off"
        onChange={(event) => setDefaultValue2(event.target.value)}
      />
      {matches ? (
        <Row justify="start" gap="2" my="2">
          <ActionButton
            data-element-id="json-editor-save-button"
            onClick={() => {
              onChange(defaultValue2);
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
              setDefaultValue2(defaultValue);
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
