import { OpenInSquareIcon } from "../../icons/OpenInSquareIcon.jsx";
import { u, getHostname } from "../ArtifactCardsAndSearchSources.jsx";
import { IsHttpUrl } from "../../state/IsHttpUrl.jsx";
export function WebSearchSourcesListView({
  sources,
  compact = false,
  emptyState = null,
}) {
  let a = (function (e) {
    let t = Array.isArray(e) ? e.filter(Boolean) : [],
      n = {};
    for (let e of t) {
      let t = e?.url || "";
      if (t) {
        n[t] ||
          (n[t] = {
            url: t,
            title: e?.title,
            faviconDomain: e?.faviconDomain,
            snippets: [],
          });
        e?.snippet &&
          !n[t].snippets.includes(e.snippet) &&
          n[t].snippets.push(e.snippet);
        !n[t].title && e?.title && (n[t].title = e.title);
        !n[t].faviconDomain &&
          e?.faviconDomain &&
          (n[t].faviconDomain = e.faviconDomain);
      }
    }
    return Object.values(n);
  })(sources);
  return a.length ? (
    <div
      data-element-id="web-search-sources-list"
      className={u("space-y-2", compact ? "" : "max-h-[60vh] overflow-auto")}
    >
      {a.map((e, s) => {
        let a,
          i = e.url,
          l = e.title || getHostname(i) || i,
          r = (a = e.faviconDomain || getHostname(i))
            ? `https://www.google.com/s2/favicons?domain=${a}&sz=64`
            : "",
          o = getHostname(i),
          snippets = e.snippets;
        return (
          <div
            data-element-id="web-search-sources-item"
            data-element-key={i}
            className={u(
              "w-full rounded-xl",
              compact
                ? "p-2 hover:bg-gray-100 dark:hover:bg-zinc-700"
                : "p-3 border border-gray-200 dark:border-zinc-800",
            )}
            key={i || s}
          >
            <a
              data-element-id="web-search-sources-item-link"
              href={IsHttpUrl(i) ? i : void 0}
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
                {r ? (
                  <img
                    src={r}
                    alt={""}
                    className={compact ? "w-4 h-4" : "w-5 h-5"}
                    loading="lazy"
                  />
                ) : (
                  <span className={compact ? "w-4 h-4" : "w-5 h-5"} />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className={u(
                    "font-medium text-gray-900 dark:text-white truncate",
                    compact ? "text-sm" : "text-sm font-semibold",
                  )}
                >
                  {l}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  {o || i}
                </div>
              </div>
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
                {snippets.map((e, s) => (
                  <div
                    className={u(
                      "text-xs text-gray-600 dark:text-gray-300 rounded-lg",
                      compact
                        ? "line-clamp-2"
                        : "p-2 bg-gray-50 dark:bg-zinc-900/50",
                    )}
                    key={s}
                  >
                    {e}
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
