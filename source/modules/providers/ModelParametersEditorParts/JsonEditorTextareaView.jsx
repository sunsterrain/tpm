import * as React from "react";
import "../ModelParametersEditor.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { JsonEditorSaveButton } from "../../components/buttons/JsonEditorSaveButton.jsx";
import { JsonEditorDiscardButton } from "../../components/buttons/JsonEditorDiscardButton.jsx";
export function JsonEditorTextareaView({
  defaultValue,
  onChange,
  jsonObjectOnly = false,
}) {
  let [value, setValue] = React.useState(defaultValue),
    matches = value !== defaultValue,
    isMissing =
      !jsonObjectOnly ||
      (() => {
        try {
          let parsed = JSON.parse(value);
          if ("object" != typeof parsed || Array.isArray(parsed)) return false;
          return true;
        } catch (error) {
          return false;
        }
      })();
  return (
    <div>
      {matches ? (
        <div className="text-xs text-orange-500 mb-1">
          <Trans id="ICsA6P" />
        </div>
      ) : null}
      {jsonObjectOnly && !isMissing ? (
        <div className="text-xs text-red-500 mb-1">
          <Trans id="TlBnce" />
        </div>
      ) : null}
      <textarea
        data-element-id="json-editor-textarea"
        type="text"
        placeholder={'{ "max_tokens": 1000 }'}
        className={joinClassNames(
          "w-full px-3 py-1.5 border rounded-md shadow-sm focus:outline-none sm:text-sm dark:bg-zinc-700  disabled:text-gray-500",
          matches
            ? "border-orange-500 dark:border-orange-900/20 focus:ring-orange-500 focus:border-orange-500 "
            : "border-gray-300 dark:border-white/20 focus:ring-blue-500 focus:border-blue-500 ",
        )}
        value={value}
        autoComplete="off"
        onChange={(event) => setValue(event.target.value)}
      />
      {matches ? (
        <div className="flex items-center justify-start gap-2 my-2">
          <JsonEditorSaveButton
            onClick={() => {
              onChange(value);
            }}
            type="submit"
          >
            <span>
              <Trans id="tfDRzk" />
            </span>
          </JsonEditorSaveButton>
          <JsonEditorDiscardButton
            onClick={() => {
              setValue(defaultValue);
            }}
            type="submit"
          >
            <span>
              <Trans id="bzSI52" />
            </span>
          </JsonEditorDiscardButton>
        </div>
      ) : null}
    </div>
  );
}
