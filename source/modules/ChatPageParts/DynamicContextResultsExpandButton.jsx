import { CheckIcon } from "../icons/CheckIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import {
  dynamicContextSourceLabels,
  SearchResultDetails,
} from "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
export function DynamicContextResultsExpandButton({ results }) {
  const { i18n } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const [result, setResult] = useState(null);
  const hasMatchingResult = results.some(
    (response) => response.status === "pending",
  );
  const hasMatchingResult2 = results.some(
    (response) => response.status === "error",
  );
  return (
    <div>
      <Stack pxAt750="2">
        <Button
          data-element-id="dynamic-context-results-expand-button"
          onClick={() => setIsExpanded((previousFlag) => !previousFlag)}
          layout="rowStart"
          gap="2"
          scale="sm"
          className={joinClassNames(
            "text-gray-500 hover:underline",
            isExpanded ? "flex w-full" : "inline-flex",
          )}
        >
          {hasMatchingResult2 ? (
            <>
              <CloseIcon className="text-red-600 dark:text-red-500 h-5 w-5 shrink-0" />
              <span>
                <Trans id="aUncCu" /* Some dynamic context failed */ />
              </span>
            </>
          ) : hasMatchingResult ? (
            <>
              <LoadingSpinner />
              <span>
                <Trans
                  id="KK6EVF"
                  /* Fetching dynamic context... ({0}) */ values={{
                    0: results.length,
                  }}
                />
              </span>
            </>
          ) : (
            <>
              <DocumentIcon className="h-5 w-5 shrink-0" />
              <span>
                <Trans
                  id="pEwOrQ"
                  /* Dynamic context applied ({0}) */ values={{
                    0: results.length,
                  }}
                />
              </span>
            </>
          )}
        </Button>
        {isExpanded ? (
          <Stack className="ms-1" padding="2" textSize="xs" space="1">
            {results.map((contextResult) => {
              const localeString = (
                contextResult.details?.result?.length || 0
              ).toLocaleString();
              return (
                <Row justify="start" gap="2" key={contextResult.source.id}>
                  {contextResult.status === "pending" ? (
                    <LoadingSpinner />
                  ) : contextResult.status === "done" ? (
                    <CheckIcon className="text-green-600 dark:text-green-500 h-5 w-5 shrink-0" />
                  ) : contextResult.status === "error" ? (
                    <CloseIcon className="text-red-600 dark:text-red-500 h-5 w-5 shrink-0" />
                  ) : null}
                  <span className="cursor-default bg-slate-900/10 dark:bg-white/10 text-slate-600 dark:text-white/70 px-1.5 py-0.5 text-xs rounded-md font-semibold capitalize">
                    {dynamicContextSourceLabels[contextResult.source.type]
                      ? i18n._(
                          dynamicContextSourceLabels[contextResult.source.type],
                        )
                      : contextResult.source.type}
                  </span>
                  <IconButton
                    data-element-id="dynamic-context-result-details-button"
                    data-element-key={contextResult.source.id}
                    onClick={() => setResult(contextResult)}
                    rounded="lg"
                    layout="rowCenter"
                    gap="2"
                    padding="icon"
                    className="focus-visible:outline-slate-600 dark:focus-visible:outline-slate-400 -ms-1 hover:underline"
                  >
                    <Text weight="medium">
                      {contextResult.source.name ||
                        CoreI18n._({
                          id: "pBfwxq" /* (Unnamed context) */,
                        })}
                    </Text>
                    {contextResult.details?.result?.length ? (
                      <span className="text-slate-500 dark:text-white/70 text-xs">
                        <Trans
                          id="8P3dUL"
                          /* ({charCount} chars) */ values={{
                            charCount: localeString,
                          }}
                        />
                      </span>
                    ) : null}
                  </IconButton>
                </Row>
              );
            })}
          </Stack>
        ) : null}
      </Stack>
      <AppDialog
        data-element-id="dynamic-context-result-dialog"
        open={!!result}
        setOpen={() => setResult(null)}
        wide2={true}
      >
        {result ? <SearchResultDetails result={result} /> : null}
      </AppDialog>
    </div>
  );
}
