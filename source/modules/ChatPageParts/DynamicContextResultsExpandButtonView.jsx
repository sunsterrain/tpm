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
import { RowStart2 } from "../components/layout/Row.jsx";
import { DynamicContextResultDetailsButton } from "../components/buttons/DynamicContextResultDetailsButton.jsx";
import { MediumText } from "../components/text/Text.jsx";
export function DynamicContextResultsExpandButtonView({ results }) {
  let { i18n } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [result, setResult] = React.useState(null),
    value = results.some((result2) => "pending" === result2.status),
    value2 = results.some((result2) => "error" === result2.status);
  return (
    <div>
      <div className="@[750px]:px-2">
        <button
          data-element-id="dynamic-context-results-expand-button"
          onClick={() => setFlag((previousFlag) => !previousFlag)}
          className={joinClassNames(
            flag ? "flex w-full" : "inline-flex",
            "text-gray-500 flex items-center justify-start gap-2 text-sm hover:underline",
          )}
        >
          {value2 ? (
            <ReactJsxRuntime.Fragment>
              <CloseIcon className="text-red-600 dark:text-red-500 h-5 w-5 shrink-0" />
              <span>
                <Trans id="aUncCu" />
              </span>
            </ReactJsxRuntime.Fragment>
          ) : value ? (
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
        {flag ? (
          <div className="ms-1 p-2 text-xs space-y-1">
            {results.map((result2) => {
              let value3 = (
                result2.details?.result?.length || 0
              ).toLocaleString();
              return (
                <RowStart2 key={result2.source.id}>
                  {"pending" === result2.status ? (
                    <LoadingSpinner />
                  ) : "done" === result2.status ? (
                    <CheckIcon className="text-green-600 dark:text-green-500 h-5 w-5 shrink-0" />
                  ) : "error" === result2.status ? (
                    <CloseIcon className="text-red-600 dark:text-red-500 h-5 w-5 shrink-0" />
                  ) : null}
                  <span className="cursor-default bg-slate-900/10 dark:bg-white/10 text-slate-600 dark:text-white/70 px-1.5 py-0.5 text-xs rounded-md font-semibold capitalize">
                    {dynamicContextSourceLabels[result2.source.type]
                      ? i18n._(dynamicContextSourceLabels[result2.source.type])
                      : result2.source.type}
                  </span>
                  <DynamicContextResultDetailsButton
                    data-element-key={result2.source.id}
                    onClick={() => setResult(result2)}
                  >
                    <MediumText>
                      {result2.source.name ||
                        CoreI18n._({
                          id: "pBfwxq",
                        })}
                    </MediumText>
                    {result2.details?.result?.length ? (
                      <span className="text-slate-500 dark:text-white/70 text-xs">
                        <Trans
                          id="8P3dUL"
                          values={{
                            charCount: value3,
                          }}
                        />
                      </span>
                    ) : null}
                  </DynamicContextResultDetailsButton>
                </RowStart2>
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
