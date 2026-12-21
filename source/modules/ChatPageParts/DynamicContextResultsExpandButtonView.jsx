import { CheckIcon } from "../icons/CheckIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { dynamicContextSourceLabels, ResultView } from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function DynamicContextResultsExpandButtonView({ results }) {
  let { i18n } = useLingui(),
    [s, a] = React.useState(false),
    [result, setResult] = React.useState(null),
    r = results.some((e) => "pending" === e.status),
    l = results.some((e) => "error" === e.status);
  return (
    <div>
      <div className="@[750px]:px-2">
        <button
          data-element-id="dynamic-context-results-expand-button"
          onClick={() => a((e) => !e)}
          className={joinClassNames(
            s ? "flex w-full" : "inline-flex",
            "text-gray-500 flex items-center justify-start gap-2 text-sm hover:underline",
          )}
        >
          {l ? (
            <ReactJsxRuntime.Fragment>
              <CloseIcon className="text-red-600 dark:text-red-500 h-5 w-5 shrink-0" />
              <span>
                <Trans id="aUncCu" />
              </span>
            </ReactJsxRuntime.Fragment>
          ) : r ? (
            <ReactJsxRuntime.Fragment>
              <LoadingSpinner />
              <span>
                <Trans
                  id="KK6EVF"
                  values={{
                    0: results.length,
                  }}
                />
              </span>
            </ReactJsxRuntime.Fragment>
          ) : (
            <ReactJsxRuntime.Fragment>
              <DocumentIcon className="h-5 w-5 shrink-0" />
              <span>
                <Trans
                  id="pEwOrQ"
                  values={{
                    0: results.length,
                  }}
                />
              </span>
            </ReactJsxRuntime.Fragment>
          )}
        </button>
        {s ? (
          <div className="ms-1 p-2 text-xs space-y-1">
            {results.map((e) => {
              let s = (e.details?.result?.length || 0).toLocaleString();
              return (
                <div
                  className="flex items-center justify-start gap-2"
                  key={e.source.id}
                >
                  {"pending" === e.status ? (
                    <LoadingSpinner />
                  ) : "done" === e.status ? (
                    <CheckIcon className="text-green-600 dark:text-green-500 h-5 w-5 shrink-0" />
                  ) : "error" === e.status ? (
                    <CloseIcon className="text-red-600 dark:text-red-500 h-5 w-5 shrink-0" />
                  ) : null}
                  <span className="cursor-default bg-slate-900/10 dark:bg-white/10 text-slate-600 dark:text-white/70 px-1.5 py-0.5 text-xs rounded-md font-semibold capitalize">
                    {dynamicContextSourceLabels[e.source.type]
                      ? i18n._(dynamicContextSourceLabels[e.source.type])
                      : e.source.type}
                  </span>
                  <button
                    data-element-id="dynamic-context-result-details-button"
                    data-element-key={e.source.id}
                    onClick={() => setResult(e)}
                    className="focus-visible:outline-slate-600 dark:focus-visible:outline-slate-400 rounded-lg -ms-1 p-1 hover:underline flex items-center justify-center gap-2"
                  >
                    <span className="font-medium">
                      {e.source.name ||
                        CoreI18n._({
                          id: "pBfwxq",
                        })}
                    </span>
                    {e.details?.result?.length ? (
                      <span className="text-slate-500 dark:text-white/70 text-xs">
                        <Trans
                          id="8P3dUL"
                          values={{
                            charCount: s,
                          }}
                        />
                      </span>
                    ) : null}
                  </button>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <AppDialog
        data-element-id="dynamic-context-result-dialog"
        open={!!result}
        setOpen={() => setResult(null)}
        wide2={true}
      >
        {result ? <ResultView result={result} /> : null}
      </AppDialog>
    </div>
  );
}
