import * as React from "react";
import "../ModelParametersEditor.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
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
        <Stack
          layout="row"
          align="center"
          justify="start"
          gap="2"
          className="my-2"
        >
          <Button
            data-element-id="json-editor-save-button"
            onClick={() => {
              onChange(value);
            }}
            type="submit"
            variant="success"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="sm"
            padding="compact"
          >
            <span>
              <Trans id="tfDRzk" />
            </span>
          </Button>
          <Button
            data-element-id="json-editor-discard-button"
            onClick={() => {
              setValue(defaultValue);
            }}
            type="submit"
            variant="danger"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="2"
            focusRing
            scale="sm"
            padding="compact"
          >
            <span>
              <Trans id="bzSI52" />
            </span>
          </Button>
        </Stack>
      ) : null}
    </div>
  );
}
