import { DocumentIcon } from "../../shared/icons/DocumentIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { dynamicContextSourceLabels } from "./dynamicContextSourceLabels.ts";
import { SearchResultDetails } from "../chat/search/SearchResultDetails.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { FailedMarkIcon } from "./ui/FailedMarkIcon.tsx";
import {
  ContextSourceTag,
  ContextSuccessIcon,
  DynamicContextResultDetailsButton,
  DynamicContextResultsFrame,
  UnnamedContextSection,
} from "./DynamicContextResultsElements.tsx";

/** What came back from one of an agent's dynamic context sources. */
interface DynamicContextResult {
  status: "pending" | "error" | (string & {});
  source: { id: string; name?: string; type: string; [key: string]: any };
  details?: { result?: string; [key: string]: any };
  [key: string]: any;
}

function ContextResultStatusIcon({ contextResult }: { contextResult: DynamicContextResult }) {
  if (contextResult.status === "pending") return <LoadingSpinner />;
  if (contextResult.status === "done") return <ContextSuccessIcon />;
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
      <Stack pxAt750="2">
        <DynamicContextResultsFrame
          data-element-id="dynamic-context-results-expand-button"
          onClick={() => setIsExpanded((previousFlag) => !previousFlag)}
          fullWidth={isExpanded}
          flex={isExpanded}
          display={isExpanded ? undefined : "inline-flex"}
        >
          {hasFailedResponse ? (
            <>
              <FailedMarkIcon />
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
              <DocumentIcon size="5" noShrink />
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
        </DynamicContextResultsFrame>
        {isExpanded ? (
          <UnnamedContextSection>
            {results.map((contextResult) => {
              const localeString = (contextResult.details?.result?.length || 0).toLocaleString();
              return (
                <Row justify="start" gap="2" key={contextResult.source.id}>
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
                    <Text weight="medium">
                      {contextResult.source.name ||
                        CoreI18n._({
                          id: "pBfwxq" /* (Unnamed context) */,
                        })}
                    </Text>
                    {contextResult.details?.result?.length ? (
                      <Text tone="slateMuted" scale="xs" className="dark:text-white/70">
                        <Trans
                          id="8P3dUL"
                          /* ({charCount} chars) */ values={{
                            charCount: localeString,
                          }}
                        />
                      </Text>
                    ) : null}
                  </DynamicContextResultDetailsButton>
                </Row>
              );
            })}
          </UnnamedContextSection>
        ) : null}
      </Stack>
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
