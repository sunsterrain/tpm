import { DocumentIcon } from "../../shared/icons/DocumentIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { dynamicContextSourceLabels } from "./dynamicContextSourceLabels.js";
import { SearchResultDetails } from "../chat/search/SearchResultDetails.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { FailedMarkIcon } from "../../shared/ui/icons/FailedMarkIcon.jsx";
import {
  ContextSourceTag,
  ContextSuccessIcon,
  DynamicContextResultDetailsButton,
  DynamicContextResultsExpandButtonFrame,
  UnnamedContextSection,
} from "./DynamicContextResultsExpandButtonElements.jsx";

export function DynamicContextResultsExpandButton({ results }) {
  const { i18n } = useLingui();
  const [isExpanded, setIsExpanded] = useState(false);
  const [contextResult, setContextResult] = useState(null);
  const hasMatchingResult = results.some(
    (response) => response.status === "pending",
  );
  const hasMatchingResult2 = results.some(
    (response) => response.status === "error",
  );
  return (
    <div>
      <Stack pxAt750="2">
        <DynamicContextResultsExpandButtonFrame
          data-element-id="dynamic-context-results-expand-button"
          onClick={() => setIsExpanded((previousFlag) => !previousFlag)}
          className={isExpanded ? "flex w-full" : "inline-flex"}
        >
          {hasMatchingResult2 ? (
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
        </DynamicContextResultsExpandButtonFrame>
        {isExpanded ? (
          <UnnamedContextSection>
            {results.map((contextResult) => {
              const localeString = (
                contextResult.details?.result?.length || 0
              ).toLocaleString();
              return (
                <Row justify="start" gap="2" key={contextResult.source.id}>
                  {contextResult.status === "pending" ? (
                    <LoadingSpinner />
                  ) : contextResult.status === "done" ? (
                    <ContextSuccessIcon />
                  ) : contextResult.status === "error" ? (
                    <FailedMarkIcon />
                  ) : null}
                  <ContextSourceTag>
                    {dynamicContextSourceLabels[contextResult.source.type]
                      ? i18n._(
                          dynamicContextSourceLabels[contextResult.source.type],
                        )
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
                      <Text
                        tone="slateMuted"
                        scale="xs"
                        className="dark:text-white/70"
                      >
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
        extraWide={true}
      >
        {contextResult ? <SearchResultDetails result={contextResult} /> : null}
      </AppDialog>
    </div>
  );
}
