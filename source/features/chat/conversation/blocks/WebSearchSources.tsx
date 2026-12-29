import { Box } from "../../../../shared/ui/Box.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../../../shared/ui/Text.tsx";
import { InlineRow } from "../../../../shared/ui/InlineRow.tsx";
import { Button } from "../../../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../../../shared/ui/Button.tsx";
import type { TextProps } from "../../../../shared/ui/Text.tsx";
import type { MouseEvent } from "react";

function WebSearchSourcesFrame(props: ButtonProps) {
  return (
    <Button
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
      {...props}
    />
  );
}

function SourceFavicon(props: TextProps) {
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
      {...props}
    />
  );
}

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
