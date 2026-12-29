import type { ComponentProps, MouseEvent } from "react";
import { Trans } from "@lingui/react";

import { Button, type ButtonProps } from "../../../../shared/ui/Button.tsx";

import { getHostname } from "../../../artifacts/artifactCardsAndSearchSourcesHelpers.ts";

function WebSearchSourcesFrame(props: ButtonProps) {
  return (
    <Button
      className="inline-flex items-center px-3 py-2 text-gray-600 dark:text-gray-200 border-gray-200 dark:border-zinc-700 rounded-full font-semibold gap-2 text-sm border bg-gray-50 max-w-full mt-3 dark:bg-zinc-900/40 hover:bg-gray-100 dark:hover:bg-zinc-900/70 active:bg-gray-200 dark:active:bg-zinc-900"
      {...props}
    />
  );
}

function SourceFavicon({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={`flex items-center bg-white dark:bg-zinc-800 border-gray-200 dark:border-zinc-700 h-6 w-6 rounded-full border overflow-hidden justify-center ${className ?? ""}`}
      {...props}
    />
  );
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
        <span className="flex items-center">
          {previewSources.map((item, index) => {
            const url = item.url;
            const faviconDomain = item.faviconDomain || getHostname(url);
            const src = faviconDomain
              ? `https://www.google.com/s2/favicons?domain=${faviconDomain}&sz=64`
              : "";
            return (
              <SourceFavicon
                className={index === 0 ? "" : "-ms-2"}
                key={item.id || item.url || index}
              >
                {src ? (
                  <img src={src} alt={""} className="h-4 w-4" loading="lazy" />
                ) : (
                  <span className="h-4 w-4" />
                )}
              </SourceFavicon>
            );
          })}
        </span>
        <span className="truncate">
          <Trans id="Sources" />
        </span>
        {sourceCount > previewSources.length ? (
          <span className="text-xs font-bold text-gray-500 dark:text-gray-400">
            +{sourceCount - previewSources.length}
          </span>
        ) : null}
      </WebSearchSourcesFrame>
    );
  }
  return null;
}
