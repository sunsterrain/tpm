import { WebSearchSourceExcerpt } from "./WebSearchSourcesListElements.tsx";
import { WebSearchSourceBody } from "./WebSearchSourcesListElements.tsx";
import { WebSearchSourceIconFrame } from "./WebSearchSourcesListElements.tsx";
import { WebSearchSourceCard } from "./WebSearchSourcesListElements.tsx";
import { OpenInSquareIcon } from "../../../shared/icons/OpenInSquareIcon.tsx";
import { getHostname } from "../../artifacts/artifactCardsAndSearchSourcesHelpers.ts";
import { IsHttpUrl } from "../../../shared/utils/IsHttpUrl.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import {
  SourceOpenIconSlot,
  SourceTitle,
  WebSearchSourcesItem,
} from "./WebSearchSourcesListElements.tsx";
import type { Key, ReactNode } from "react";

function getItems(sourceItems: any[]) {
  const validSources = Array.isArray(sourceItems) ? sourceItems.filter(Boolean) : [];
  const sourcesByURL: Record<string, any> = {};
  for (const item of validSources) {
    const url = item?.url || "";
    if (url) {
      if (!sourcesByURL[url]) {
        sourcesByURL[url] = {
          url,
          title: item?.title,
          faviconDomain: item?.faviconDomain,
          snippets: [],
        };
      }
      if (item?.snippet && !sourcesByURL[url].snippets.includes(item.snippet)) {
        sourcesByURL[url].snippets.push(item.snippet);
      }
      if (!sourcesByURL[url].title && item?.title) {
        sourcesByURL[url].title = item.title;
      }
      if (!sourcesByURL[url].faviconDomain && item?.faviconDomain) {
        sourcesByURL[url].faviconDomain = item.faviconDomain;
      }
    }
  }
  return Object.values(sourcesByURL);
}

interface WebSearchSourcesListProps {
  sources: any[];
  compact?: boolean;
  emptyState?: ReactNode;
}

export function WebSearchSourcesList({
  sources,
  compact = false,
  emptyState = null,
}: WebSearchSourcesListProps) {
  const sourceItems = getItems(sources);
  return sourceItems.length ? (
    <Box
      data-element-id="web-search-sources-list"
      space="2"
      overflow={compact ? undefined : "auto"}
      maxHeight={compact ? undefined : "60vh"}
    >
      {sourceItems.map((item, index: number) => {
        const url = item.url;
        const title = item.title || getHostname(url) || url;
        const faviconDomain = item.faviconDomain || getHostname(url);
        const src = faviconDomain
          ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
          : "";
        const hostname = getHostname(url);
        const snippets = item.snippets;
        return (
          <WebSearchSourceCard
            data-element-id="web-search-sources-item"
            data-element-key={url}
            compact={compact}
            key={url || index}
          >
            <WebSearchSourcesItem
              data-element-id="web-search-sources-item-link"
              href={IsHttpUrl(url) ? url : undefined}
              target="_blank"
              rel="noreferrer"
            >
              <WebSearchSourceIconFrame compact={compact}>
                {src ? (
                  <Box as="img" src={src} alt={""} box={compact ? "4" : "5"} loading="lazy" />
                ) : (
                  <Text box={compact ? "4" : "5"} />
                )}
              </WebSearchSourceIconFrame>
              <Stack minZero grow>
                <SourceTitle compact={compact}>{title}</SourceTitle>
                <Box tone="grayMuted" textSize="xs" truncate>
                  {hostname || url}
                </Box>
              </Stack>
              {compact ? null : (
                <SourceOpenIconSlot>
                  <OpenInSquareIcon size="4" />
                </SourceOpenIconSlot>
              )}
            </WebSearchSourcesItem>
            {snippets.length > 0 ? (
              <WebSearchSourceBody compact={compact}>
                {snippets.map((snippet: ReactNode, index: Key) => (
                  <WebSearchSourceExcerpt compact={compact} key={index}>
                    {snippet}
                  </WebSearchSourceExcerpt>
                ))}
              </WebSearchSourceBody>
            ) : null}
          </WebSearchSourceCard>
        );
      })}
    </Box>
  ) : (
    emptyState
  );
}
