import { Box } from "../../../../shared/ui/Box.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../../shared/ui/Text.tsx";
import { InlineRow } from "../../../../shared/ui/InlineRow.tsx";
import { SourceFavicon, WebSearchSourcesFrame } from "./WebSearchSourcesElements.tsx";
import type { MouseEvent } from "react";

function getHostFromText(text: string | URL) {
  if (typeof text != "string" || !text.trim()) return "";
  try {
    return new URL(text).hostname || "";
  } catch (error) {
    const match = text.trim().match(/^https?:\/\/([^/]+)/i);
    return match?.[1] || "";
  }
}

interface WebSearchSourcesProps {
  sources: any[];
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

export function WebSearchSources({ sources, onClick }: WebSearchSourcesProps) {
  const sourceList = Array.isArray(sources) ? sources.filter(Boolean) : [];
  const sourceCount = sourceList.length;
  const previewSources = sourceList.slice(0, 3);
  if (sourceCount) {
    return (
      <WebSearchSourcesFrame
        type="button"
        data-element-id="websearch-sources-button"
        onClick={(event) => {
          event.stopPropagation();
          onClick?.(event);
        }}
      >
        <InlineRow>
          {previewSources.map((item, index) => {
            const url = item.url;
            const faviconDomain = item.faviconDomain || getHostFromText(url);
            const src = faviconDomain
              ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
              : "";
            return (
              <SourceFavicon ms={index === 0 ? undefined : "-2"} key={item.id || item.url || index}>
                {src ? (
                  <Box as="img" src={src} alt={""} box="4" loading="lazy" />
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
        {sourceCount > previewSources.length ? (
          <Text scale="xs" weight="bold" tone="grayMuted">
            +{sourceCount - previewSources.length}
          </Text>
        ) : null}
      </WebSearchSourcesFrame>
    );
  }
  return null;
}
