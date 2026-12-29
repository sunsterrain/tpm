import { type ComponentProps, useState } from "react";
import { IconButton } from "../../shared/ui/IconButton.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { DocumentIcon } from "../../shared/icons/DocumentIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { dynamicContextSourceLabels } from "./dynamicContextSourceLabels.ts";
import { SearchResultDetails } from "../chat/search/SearchResultDetails.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { FailedMarkIcon } from "./ui/FailedMarkIcon.tsx";

/** What came back from one of an agent's dynamic context sources. */
interface DynamicContextResult {
  status: "pending" | "error" | (string & {});
  source: { id: string; name?: string; type: string; [key: string]: any };
  details?: { result?: string; [key: string]: any };
  [key: string]: any;
}

function ContextResultStatusIcon({ contextResult }: { contextResult: DynamicContextResult }) {
  if (contextResult.status === "pending") return <LoadingSpinner />;
  if (contextResult.status === "done")
    return <CheckIcon className="text-green-600 dark:text-green-500 h-5 w-5 shrink-0" />;
  if (contextResult.status === "error") return <FailedMarkIcon />;
  return null;
}

export function DynamicContextResults({ results }: { results: DynamicContextResult[] }) {
  const { i18n } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const [contextResult, setContextResult] = useState<DynamicContextResult | null>(null);
  const hasMatchingResult = results.some((response) => response.status === "pending");
  const hasFailedResponse = results.some((response) => response.status === "error");
  return (
    <div>
      <div className="@[750px]:px-2">
        <Button
          className={`flex items-center justify-start gap-2 text-sm text-gray-500 hover:underline ${isExpanded ? "w-full" : ""} ${isExpanded ? "flex" : ""} ${isExpanded ? "" : "inline-flex"}`}
          data-element-id="dynamic-context-results-expand-button"
          onClick={() => setIsExpanded((previousFlag) => !previousFlag)}
        >
          {hasFailedResponse ? (
            <>
              <FailedMarkIcon />
              <span>
                <Trans id="Some dynamic context failed" />
              </span>
            </>
          ) : hasMatchingResult ? (
            <>
              <LoadingSpinner />
              <span>
                <Trans
                  id="Fetching dynamic context... ({0})"
                  values={{
                    0: results.length,
                  }}
                />
              </span>
            </>
          ) : (
            <>
              <DocumentIcon className="w-5 h-5 shrink-0" />
              <span>
                <Trans
                  id="Dynamic context applied ({0})"
                  values={{
                    0: results.length,
                  }}
                />
              </span>
            </>
          )}
        </Button>
        {isExpanded ? (
          <div className="ms-1 p-2 text-xs space-y-1">
            {results.map((contextResult) => {
              const localeString = (contextResult.details?.result?.length || 0).toLocaleString();
              return (
                <div
                  className="flex items-center justify-start gap-2"
                  key={contextResult.source.id}
                >
                  <ContextResultStatusIcon contextResult={contextResult} />
                  <ContextSourceTag>
                    {dynamicContextSourceLabels[contextResult.source.type]
                      ? i18n._(dynamicContextSourceLabels[contextResult.source.type])
                      : contextResult.source.type}
                  </ContextSourceTag>
                  <DynamicContextResultDetailsButton
                    data-element-id="dynamic-context-result-details-button"
                    data-element-key={contextResult.source.id}
                    onClick={() => setContextResult(contextResult)}
                  >
                    <span className="font-medium">
                      {contextResult.source.name || CoreI18n._("(Unnamed context)")}
                    </span>
                    {contextResult.details?.result?.length ? (
                      <span className="text-slate-500 text-xs dark:text-white/70">
                        <Trans
                          id="({charCount} chars)"
                          values={{
                            charCount: localeString,
                          }}
                        />
                      </span>
                    ) : null}
                  </DynamicContextResultDetailsButton>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <AppDialog
        data-element-id="dynamic-context-result-dialog"
        open={!!contextResult}
        setOpen={() => setContextResult(null)}
        size="xl"
      >
        {contextResult ? <SearchResultDetails result={contextResult} /> : null}
      </AppDialog>
    </div>
  );
}

function ContextSourceTag(props: ComponentProps<"span">) {
  return (
    <span
      className="bg-slate-900/10 dark:bg-white/10 text-slate-600 text-xs font-semibold rounded-md px-1.5 py-0.5 cursor-default dark:text-white/70 capitalize"
      {...props}
    />
  );
}

function DynamicContextResultDetailsButton(props: ComponentProps<typeof IconButton>) {
  return (
    <IconButton
      className="rounded-lg flex items-center justify-center gap-2 focus-visible:outline-slate-600 hover:underline dark:focus-visible:outline-slate-400 -ms-1"
      padding="icon"
      {...props}
    />
  );
}
