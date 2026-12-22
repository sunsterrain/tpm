import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../MessageContent.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export function WebsearchSourcesButton({ sources, onClick }) {
  const items = Array.isArray(sources) ? sources.filter(Boolean) : [];
  const length = items.length;
  const sliced = items.slice(0, 3);
  if (length) {
    return (
      <button
        type="button"
        data-element-id="websearch-sources-button"
        className={joinClassNames(
          "mt-3 inline-flex items-center gap-2 rounded-full border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900/40 px-3 py-2 text-sm font-semibold text-gray-600 dark:text-gray-200",
          "hover:bg-gray-100 dark:hover:bg-zinc-900/70 active:bg-gray-200 dark:active:bg-zinc-900",
          "max-w-full",
        )}
        onClick={(event) => {
          event.stopPropagation();
          onClick?.(event);
        }}
      >
        <InlineRow>
          {sliced.map((item, index) => {
            let url;
            let faviconDomain;
            url = item.url;
            faviconDomain =
              item.faviconDomain ||
              (function (text) {
                if (typeof text != "string" || !text.trim()) return "";
                try {
                  return new URL(text).hostname || "";
                } catch (error) {
                  const match = text.trim().match(/^https?:\/\/([^/]+)/i);
                  return match?.[1] || "";
                }
              })(url);
            const src = faviconDomain
              ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
              : "";
            return (
              <span
                className={joinClassNames(
                  "w-6 h-6 rounded-full bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 overflow-hidden flex items-center justify-center",
                  index === 0 ? "" : "-ms-2",
                )}
                key={item.id || item.url || index}
              >
                {src ? (
                  <img src={src} alt={""} className="w-4 h-4" loading="lazy" />
                ) : (
                  <span className="w-4 h-4" />
                )}
              </span>
            );
          })}
        </InlineRow>
        <Text truncate>
          <Trans id="sBJ5MF" /* Sources */ />
        </Text>
        {length > sliced.length ? (
          <Text scale="xs" weight="bold" tone="grayMuted">
            +{length - sliced.length}
          </Text>
        ) : null}
      </button>
    );
  }
  return null;
}
