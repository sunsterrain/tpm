import { PluginIcon } from "../../../plugins/PluginIcon.tsx";
import {
  SEARCH_ACTION_PATTERN,
  FIND_IN_PAGE_PATTERN,
  OPEN_ACTION_PATTERN,
  READ_PAGE_PATTERN,
} from "../WebSearchActionLabels.ts";
import { getProviderTools } from "../../../providers/providerTools.ts";
import { useLingui, Trans } from "@lingui/react";

import { IconTile } from "../../../../shared/ui/common/IconTile.tsx";

import { ToolCallSummaryRow } from "../../../../shared/ui/layout/ToolCallSummaryRow.tsx";

import type { I18n } from "@lingui/core";

interface GetSearchStatusLabelInput {
  status: any;
  query: string;
  i18n: I18n;
}

function getSearchStatusLabel({ status, query, i18n }: GetSearchStatusLabelInput) {
  if (status === "completed") {
    if (query) {
      return i18n._("Searched: {query}", {
        query,
      });
    }
    return i18n._("Searched");
  }
  if (status === "in_progress" || status === "running") {
    if (query) {
      return i18n._("Searching: {query}", {
        query,
      });
    }
    return i18n._("Searching");
  }
  if (query) {
    return i18n._("Web search: {query}", {
      query,
    });
  }
  return i18n._("Web search");
}

function translateSearchDescription({ description, i18n }: { description: string; i18n: I18n }) {
  const searchMatch = description.match(SEARCH_ACTION_PATTERN);
  if (searchMatch) {
    const [, query] = searchMatch;
    return i18n._('Search "{query}"', {
      query,
    });
  }
  const findInPageMatch = description.match(FIND_IN_PAGE_PATTERN);
  if (findInPageMatch) {
    const [, pattern, url] = findInPageMatch;
    return i18n._('Find "{pattern}" in {url}', {
      pattern,
      url,
    });
  }
  const openMatch = description.match(OPEN_ACTION_PATTERN);
  if (openMatch) {
    const [, url] = openMatch;
    return i18n._("Open {url}", {
      url,
    });
  }
  const readPageMatch = description.match(READ_PAGE_PATTERN);
  if (readPageMatch) {
    const [, url] = readPageMatch;
    return i18n._("Read page {url}", {
      url,
    });
  }
  return description;
}

export function WebsearchCallsBlockView({ calls }: { calls: any[] }) {
  const { i18n, _: translate } = useLingui();
  const callList = Array.isArray(calls) ? calls.filter(Boolean) : [];
  if (!callList.length) return null;
  const webSearchTool =
    (getProviderTools() || []).find(
      (providerTool) => providerTool.providerToolID === "PROVIDER_WEB_SEARCH",
    ) || null;
  return (
    <div data-element-id="websearch-calls-block" className="mb-2">
      {callList.map((item, index) => {
        const description = typeof item?.description == "string" ? item.description : "";
        const query = typeof item?.query == "string" ? item.query : "";
        const status = typeof item?.status == "string" ? item.status : "";
        const searchLabel = description
          ? translateSearchDescription({
              description,
              i18n,
            })
          : getSearchStatusLabel({
              status,
              query,
              i18n,
            });
        return (
          <div
            className="flex items-center justify-start gap-2 w-full mb-2"
            key={item?.id || `${index}:${query || description}`}
          >
            <IconTile>
              <PluginIcon size="extra-small" plugin={webSearchTool} />
            </IconTile>
            <ToolCallSummaryRow>
              <span className="font-semibold">
                {webSearchTool?.title || <Trans id="Search Web" />}
              </span>
              <span
                style={{
                  fontFeatureSettings: "tnum",
                  fontVariantNumeric: "tabular-nums",
                }}
                className="italic truncate"
              >
                {searchLabel}
              </span>
            </ToolCallSummaryRow>
          </div>
        );
      })}
    </div>
  );
}
