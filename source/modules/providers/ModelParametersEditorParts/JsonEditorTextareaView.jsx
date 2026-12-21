import * as React from "react";
import "../ModelParametersEditor.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
export function JsonEditorTextareaView({
  defaultValue,
  onChange,
  jsonObjectOnly = false,
}) {
  let [d, o] = React.useState(defaultValue),
    c = d !== defaultValue,
    u =
      !jsonObjectOnly ||
      (() => {
        try {
          let e = JSON.parse(d);
          if ("object" != typeof e || Array.isArray(e)) return false;
          return true;
        } catch (error) {
          return false;
        }
      })();
  return (
    <div>
      {c ? (
        <div className="text-xs text-orange-500 mb-1">
          <Trans id="ICsA6P" />
        </div>
      ) : null}
      {jsonObjectOnly && !u ? (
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
          c
            ? "border-orange-500 dark:border-orange-900/20 focus:ring-orange-500 focus:border-orange-500 "
            : "border-gray-300 dark:border-white/20 focus:ring-blue-500 focus:border-blue-500 ",
        )}
        value={d}
        autoComplete="off"
        onChange={(e) => o(e.target.value)}
      />
      {c ? (
        <div className="flex items-center justify-start gap-2 my-2">
          <button
            data-element-id="json-editor-save-button"
            onClick={() => {
              onChange(d);
            }}
            type="submit"
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400 gap-2"
          >
            <span>
              <Trans id="tfDRzk" />
            </span>
          </button>
          <button
            data-element-id="json-editor-discard-button"
            onClick={() => {
              o(defaultValue);
            }}
            type="submit"
            className="inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:bg-gray-400 gap-2"
          >
            <span>
              <Trans id="bzSI52" />
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
