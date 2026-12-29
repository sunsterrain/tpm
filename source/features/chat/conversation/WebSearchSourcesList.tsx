import type { ComponentProps, Key, ReactNode } from "react";

import { AvatarFrame } from "../../../shared/ui/layout/AvatarFrame.tsx";

import { OpenInSquareIcon } from "../../../shared/icons/OpenInSquareIcon.tsx";
import { getHostname } from "../../artifacts/artifactCardsAndSearchSourcesHelpers.ts";
import { IsHttpUrl } from "../../../shared/utils/IsHttpUrl.ts";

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
    <div
      data-element-id="web-search-sources-list"
      className={`space-y-2 ${compact ? "" : "overflow-auto"} ${compact ? "" : "max-h-[60vh]"}`}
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
                  <img
                    src={src}
                    alt={""}
                    className={compact ? "h-4 w-4" : "h-5 w-5"}
                    loading="lazy"
                  />
                ) : (
                  <span className={compact ? "h-4 w-4" : "h-5 w-5"} />
                )}
              </WebSearchSourceIconFrame>
              <div className="min-w-0 flex-1">
                <SourceTitle compact={compact}>{title}</SourceTitle>
                <div className="text-gray-500 dark:text-gray-400 text-xs truncate">
                  {hostname || url}
                </div>
              </div>
              {compact ? null : (
                <SourceOpenIconSlot>
                  <OpenInSquareIcon className="w-4 h-4" />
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
    </div>
  ) : (
    emptyState
  );
}

function WebSearchSourcesItem(props: ComponentProps<"a">) {
  return (
    <a
      className="gap-2 flex transition-opacity items-start no-underline group hover:opacity-80"
      {...props}
    />
  );
}

function SourceTitle({
  compact,
  ...props
}: Omit<ComponentProps<"div">, "compact"> & { compact: boolean }) {
  return (
    <div
      className={`text-gray-900 dark:text-white text-sm font-medium truncate ${compact ? "" : "font-semibold"}`}
      {...props}
    />
  );
}

function SourceOpenIconSlot(props: ComponentProps<"div">) {
  return (
    <div
      className="mt-0.5 text-gray-400 transition-opacity ms-auto opacity-0 flex-none group-hover:opacity-100 dark:text-gray-500"
      {...props}
    />
  );
}

function WebSearchSourceCard({
  compact,
  ...props
}: Omit<ComponentProps<"div">, "compact"> & { compact: boolean }) {
  return (
    <div
      className={`w-full rounded-xl ${
        compact
          ? "p-2 hover:bg-gray-100 dark:hover:bg-zinc-700"
          : "p-3 border border-gray-200 dark:border-zinc-800"
      }`}
      {...props}
    />
  );
}

function WebSearchSourceIconFrame({
  compact,
  ...props
}: ComponentProps<"div"> & { compact: boolean }) {
  return (
    <AvatarFrame
      className={`overflow-hidden flex-none ${
        compact
          ? "w-5 h-5"
          : "w-9 h-9 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800"
      }`}
      {...props}
    />
  );
}

function WebSearchSourceBody({
  compact,
  ...props
}: Omit<ComponentProps<"div">, "compact"> & { compact: boolean }) {
  return <div className={`space-y-1 mt-2 ${compact ? "ps-7" : "ps-12 space-y-2"}`} {...props} />;
}

function WebSearchSourceExcerpt({
  compact,
  ...props
}: Omit<ComponentProps<"div">, "compact"> & { compact: boolean }) {
  return (
    <div
      className={`text-gray-600 dark:text-gray-300 rounded-lg text-xs ${compact ? "line-clamp-2" : "p-2 bg-gray-50 dark:bg-zinc-900/50"}`}
      {...props}
    />
  );
}
