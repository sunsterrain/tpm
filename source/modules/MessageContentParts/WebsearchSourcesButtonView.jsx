import { joinClassNames } from "../MessageContent.jsx";
import { Trans } from "@lingui/react";
export function WebsearchSourcesButtonView({ sources, onClick }) {
  let a = Array.isArray(sources) ? sources.filter(Boolean) : [],
    i = a.length,
    l = a.slice(0, 3);
  return i ? (
    <button
      type="button"
      data-element-id="websearch-sources-button"
      className={joinClassNames(
        "mt-3 inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900/40 px-3 py-2 text-sm font-semibold text-gray-600 dark:text-gray-200",
        "hover:bg-gray-100 dark:hover:bg-zinc-900/70 active:bg-gray-200 dark:active:bg-zinc-900",
        "max-w-full",
      )}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(e);
      }}
    >
      <span className="flex items-center">
        {l.map((e, n) => {
          var s;
          let a,
            i =
              ((s = e.url),
              (a =
                e.faviconDomain ||
                (function (e) {
                  if ("string" != typeof e || !e.trim()) return "";
                  try {
                    return new URL(e).hostname || "";
                  } catch (error) {
                    let t = e.trim().match(/^https?:\/\/([^/]+)/i);
                    return t?.[1] || "";
                  }
                })(s))
                ? `https://www.google.com/s2/favicons?domain=${a}&sz=64`
                : "");
          return (
            <span
              className={joinClassNames(
                "w-6 h-6 rounded-full bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 overflow-hidden flex items-center justify-center",
                0 === n ? "" : "-ms-2",
              )}
              key={e.id || e.url || n}
            >
              {i ? (
                <img src={i} alt={""} className="w-4 h-4" loading="lazy" />
              ) : (
                <span className="w-4 h-4" />
              )}
            </span>
          );
        })}
      </span>
      <span className="truncate">
        <Trans id="sBJ5MF" />
      </span>
      {i > l.length ? (
        <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
          +{i - l.length}
        </span>
      ) : null}
    </button>
  ) : null;
}
