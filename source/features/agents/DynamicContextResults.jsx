import { DocumentIcon } from "../../shared/icons/DocumentIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { dynamicContextSourceLabels } from "./dynamicContextSourceLabels.ts";
import { SearchResultDetails } from "../chat/search/SearchResultDetails.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { FailedMarkIcon } from "./ui/FailedMarkIcon.jsx";
import {
  ContextSourceTag,
  ContextSuccessIcon,
  DynamicContextResultDetailsButton,
  DynamicContextResultsFrame,
  UnnamedContextSection,
} from "./DynamicContextResultsElements.jsx";

function ContextResultStatusIcon({ contextResult }) {
  if (contextResult.status === "pending") return <LoadingSpinner />;
  if (contextResult.status === "done") return <ContextSuccessIcon />;
  if (contextResult.status === "error") return <FailedMarkIcon />;
  return null;
}

export function DynamicContextResults({ results }) {
  const { i18n } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const [contextResult, setContextResult] = useState(null);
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
