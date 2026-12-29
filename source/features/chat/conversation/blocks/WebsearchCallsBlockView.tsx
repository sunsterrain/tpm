import { PluginIcon } from "../../../plugins/PluginIcon.tsx";
import {
  SEARCH_ACTION_PATTERN,
  FIND_IN_PAGE_PATTERN,
  OPEN_ACTION_PATTERN,
  READ_PAGE_PATTERN,
} from "../WebSearchActionLabels.ts";
import { getProviderTools } from "../../../providers/providerTools.ts";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../../../shared/ui/Stack.tsx";
import { IconTile } from "../../../../shared/ui/common/IconTile.tsx";
import { Text } from "../../../../shared/ui/Text.tsx";
import { ToolCallSummaryRow } from "../../../../shared/ui/layout/ToolCallSummaryRow.tsx";
import { Row } from "../../../../shared/ui/Row.tsx";
import type { ComponentProps } from "react";
import type { I18n } from "@lingui/core";

function SearchWebRow(props: ComponentProps<typeof Row>) {
  return <Row justify="start" gap="2" fullWidth mb="2" {...props} />;
}

interface GetSearchStatusLabelInput {
  status: any;
  query: string;
  i18n: I18n;
}

function getSearchStatusLabel({ status, query, i18n }: GetSearchStatusLabelInput) {
  if (status === "completed") {
    if (query) {
      return i18n._({
        id: "rpif_d" /* Searched: {query} */,
        values: {
          query,
        },
      });
    }
    return i18n._({
      id: "Lv5YgE" /* Searched */,
    });
  }
  if (status === "in_progress" || status === "running") {
    if (query) {
      return i18n._({
        id: "nBSB4s" /* Searching: {query} */,
        values: {
          query,
        },
      });
    }
    return i18n._({
      id: "WRNXKp" /* Searching */,
    });
  }
  if (query) {
    return i18n._({
      id: "5_P2-4" /* Web search: {query} */,
      values: {
        query,
      },
    });
  }
  return i18n._({
    id: "AD2cb3" /* Web search */,
  });
}

function translateSearchDescription({ description, i18n }: { description: string; i18n: I18n }) {
  const searchMatch = description.match(SEARCH_ACTION_PATTERN);
  if (searchMatch) {
    const [, query] = searchMatch;
    return i18n._({
      id: "Ms8Yyg" /* Search "{query}" */,
      values: {
        query,
      },
    });
  }
  const findInPageMatch = description.match(FIND_IN_PAGE_PATTERN);
  if (findInPageMatch) {
    const [, pattern, url] = findInPageMatch;
    return i18n._({
      id: "9cDyAH" /* Find "{pattern}" in {url} */,
      values: {
        pattern,
        url,
      },
    });
  }
  const openMatch = description.match(OPEN_ACTION_PATTERN);
  if (openMatch) {
    const [, url] = openMatch;
    return i18n._({
      id: "lLEF7o" /* Open {url} */,
      values: {
        url,
      },
    });
  }
  const readPageMatch = description.match(READ_PAGE_PATTERN);
  if (readPageMatch) {
    const [, url] = readPageMatch;
    return i18n._({
      id: "YaYh5W" /* Read page {url} */,
      values: {
        url,
      },
    });
  }
  return description;
}

export function WebsearchCallsBlockView({ calls }: { calls: any[] }) {
  const { i18n, _ } = useLingui();
  const callList = Array.isArray(calls) ? calls.filter(Boolean) : [];
  if (!callList.length) return null;
  const webSearchTool =
    (getProviderTools() || []).find(
      (providerTool) => providerTool.providerToolID === "PROVIDER_WEB_SEARCH",
    ) || null;
  return (
    <Stack data-element-id="websearch-calls-block" mb="2">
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
          <SearchWebRow key={item?.id || `${index}:${query || description}`}>
            <IconTile>
              <PluginIcon size="extra-small" plugin={webSearchTool} />
            </IconTile>
            <ToolCallSummaryRow>
              <Text weight="semibold">
                {webSearchTool?.title || <Trans id="waaE9P" /* Search Web */ />}
              </Text>
              <Text
                style={{
                  fontFeatureSettings: "tnum",
                  fontVariantNumeric: "tabular-nums",
                }}
                italic
                truncate
              >
                {searchLabel}
              </Text>
            </ToolCallSummaryRow>
          </SearchWebRow>
        );
      })}
    </Stack>
  );
}
