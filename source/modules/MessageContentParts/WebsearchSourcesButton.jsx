import "../MessageContent.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";

import {
  SourceFavicon,
  WebsearchSourcesButtonFrame,
} from "./WebsearchSourcesButtonElements.jsx";
function getHostFromText(text) {
  if (typeof text != "string" || !text.trim()) return "";
  try {
    return new URL(text).hostname || "";
  } catch (error) {
    const match = text.trim().match(/^https?:\/\/([^/]+)/i);
    return match?.[1] || "";
  }
}

export function WebsearchSourcesButton({ sources, onClick }) {
  const items = Array.isArray(sources) ? sources.filter(Boolean) : [];
  const length = items.length;
  const sliced = items.slice(0, 3);
  if (length) {
    return (
      <WebsearchSourcesButtonFrame
        type="button"
        data-element-id="websearch-sources-button"
        onClick={(event) => {
          event.stopPropagation();
          onClick?.(event);
        }}
      >
        <InlineRow>
          {sliced.map((item, index) => {
            const url = item.url;
            const faviconDomain = item.faviconDomain || getHostFromText(url);
            const src = faviconDomain
              ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
              : "";
            return (
              <SourceFavicon
                className={index === 0 ? "" : "-ms-2"}
                key={item.id || item.url || index}
              >
                {src ? (
                  <img src={src} alt={""} className="w-4 h-4" loading="lazy" />
                ) : (
                  <Text box="4" />
                )}
              </SourceFavicon>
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
      </WebsearchSourcesButtonFrame>
    );
  }
  return null;
}
