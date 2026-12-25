import { OpenInSquareIcon } from "../../icons/OpenInSquareIcon.jsx";
import { getHostname } from "../ArtifactCardsAndSearchSources.jsx";
import { IsHttpUrl } from "../../state/IsHttpUrl.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
export function WebSearchSourcesList({
  sources,
  compact = false,
  emptyState = null,
}) {
  const items = (function (sourceItems) {
    const validSources = Array.isArray(sourceItems)
      ? sourceItems.filter(Boolean)
      : [];
    const sourcesByURL = {};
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
        if (
          item?.snippet &&
          !sourcesByURL[url].snippets.includes(item.snippet)
        ) {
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
  })(sources);
  return items.length ? (
    <div
      data-element-id="web-search-sources-list"
      className={joinClassNames(
        "space-y-2",
        compact ? "" : "max-h-[60vh] overflow-auto",
      )}
    >
      {items.map((item, index) => {
        let faviconDomain;
        const url = item.url;
        const title = item.title || getHostname(url) || url;
        faviconDomain = item.faviconDomain || getHostname(url);
        const src = faviconDomain
          ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
          : "";
        const hostname = getHostname(url);
        const snippets = item.snippets;
        return (
          <div
            data-element-id="web-search-sources-item"
            data-element-key={url}
            className={joinClassNames(
              "w-full rounded-xl",
              compact
                ? "p-2 hover:bg-gray-100 dark:hover:bg-zinc-700"
                : "p-3 border border-gray-200 dark:border-zinc-800",
            )}
            key={url || index}
          >
            <a
              data-element-id="web-search-sources-item-link"
              href={IsHttpUrl(url) ? url : undefined}
              target="_blank"
              rel="noreferrer"
              className={joinClassNames(
                "flex items-start gap-2 group no-underline",
                "hover:opacity-80 transition-opacity",
              )}
            >
              <div
                className={joinClassNames(
                  "flex-none rounded-lg flex items-center justify-center overflow-hidden",
                  compact
                    ? "w-5 h-5"
                    : "w-9 h-9 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800",
                )}
              >
                {src ? (
                  <img
                    src={src}
                    alt={""}
                    className={compact ? "w-4 h-4" : "w-5 h-5"}
                    loading="lazy"
                  />
                ) : (
                  <span className={compact ? "w-4 h-4" : "w-5 h-5"} />
                )}
              </div>
              <Stack minZero grow>
                <div
                  className={joinClassNames(
                    "font-medium text-gray-900 dark:text-white truncate",
                    compact ? "text-sm" : "text-sm font-semibold",
                  )}
                >
                  {title}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {hostname || url}
                </div>
              </Stack>
              {compact ? null : (
                <div className="flex-none ms-auto mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 dark:text-gray-500">
                  <OpenInSquareIcon className="w-4 h-4" />
                </div>
              )}
            </a>
            {snippets.length > 0 ? (
              <div
                className={joinClassNames(
                  "mt-2 space-y-1",
                  compact ? "ps-7" : "ps-12 space-y-2",
                )}
              >
                {snippets.map((snippet, index) => (
                  <div
                    className={joinClassNames(
                      "text-xs text-gray-600 dark:text-gray-300 rounded-lg",
                      compact
                        ? "line-clamp-2"
                        : "p-2 bg-gray-50 dark:bg-zinc-900/50",
                    )}
                    key={index}
                  >
                    {snippet}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  ) : (
    emptyState
  );
}
