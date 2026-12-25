import "../MessageContent.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Button } from "../components/ui/Button.jsx";
export function WebsearchSourcesButton({ sources, onClick }) {
  const items = Array.isArray(sources) ? sources.filter(Boolean) : [];
  const length = items.length;
  const sliced = items.slice(0, 3);
  if (length) {
    return (
      <Button
        type="button"
        data-element-id="websearch-sources-button"
        layout="inlineRow"
        padding="cozy"
        tone="grayQuiet"
        line="zinc"
        rounded="full"
        weight="semibold"
        gap="2"
        scale="sm"
        border
        fill="grayFaint"
        maxWidth="full"
        className="mt-3 dark:bg-zinc-900/40 hover:bg-gray-100 dark:hover:bg-zinc-900/70 active:bg-gray-200 dark:active:bg-zinc-900"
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
              <Text
                layout="row"
                fill="raised"
                line="zinc"
                box="6"
                rounded="full"
                border
                overflowHidden
                justify="center"
                className={index === 0 ? "" : "-ms-2"}
                key={item.id || item.url || index}
              >
                {src ? (
                  <img src={src} alt={""} className="w-4 h-4" loading="lazy" />
                ) : (
                  <Text box="4" />
                )}
              </Text>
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
      </Button>
    );
  }
  return null;
}
