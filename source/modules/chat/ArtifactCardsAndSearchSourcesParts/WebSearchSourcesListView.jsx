import { OpenInSquareIcon } from "../../icons/OpenInSquareIcon.jsx";
import { u, getHostname } from "../ArtifactCardsAndSearchSources.jsx";
import { IsHttpUrl } from "../../state/IsHttpUrl.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
export function WebSearchSourcesListView({
  sources,
  compact = false,
  emptyState = null,
}) {
  let items = (function (value) {
    let items2 = Array.isArray(value) ? value.filter(Boolean) : [],
      record = {};
    for (let item of items2) {
      let url = item?.url || "";
      if (url) {
        record[url] ||
          (record[url] = {
            url: url,
            title: item?.title,
            faviconDomain: item?.faviconDomain,
            snippets: [],
          });
        item?.snippet &&
          !record[url].snippets.includes(item.snippet) &&
          record[url].snippets.push(item.snippet);
        !record[url].title && item?.title && (record[url].title = item.title);
        !record[url].faviconDomain &&
          item?.faviconDomain &&
          (record[url].faviconDomain = item.faviconDomain);
      }
    }
    return Object.values(record);
  })(sources);
  return items.length ? (
    <div
      data-element-id="web-search-sources-list"
      className={u("space-y-2", compact ? "" : "max-h-[60vh] overflow-auto")}
    >
      {items.map((item, index) => {
        let faviconDomain,
          url = item.url,
          title = item.title || getHostname(url) || url,
          src = (faviconDomain = item.faviconDomain || getHostname(url))
            ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
            : "",
          hostname = getHostname(url),
          snippets = item.snippets;
        return (
          <div
            data-element-id="web-search-sources-item"
            data-element-key={url}
            className={u(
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
              className={u(
                "flex items-start gap-2 group no-underline",
                "hover:opacity-80 transition-opacity",
              )}
            >
              <div
                className={u(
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
                  className={u(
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
                className={u(
                  "mt-2 space-y-1",
                  compact ? "ps-7" : "ps-12 space-y-2",
                )}
              >
                {snippets.map((snippet, index2) => (
                  <div
                    className={u(
                      "text-xs text-gray-600 dark:text-gray-300 rounded-lg",
                      compact
                        ? "line-clamp-2"
                        : "p-2 bg-gray-50 dark:bg-zinc-900/50",
                    )}
                    key={index2}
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
