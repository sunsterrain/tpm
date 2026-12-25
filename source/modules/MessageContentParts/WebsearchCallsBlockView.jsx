import "../MessageContent.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import {
  SEARCH_ACTION_PATTERN,
  FIND_IN_PAGE_PATTERN,
  OPEN_ACTION_PATTERN,
  READ_PAGE_PATTERN,
} from "../chat/WebSearchActionLabels.jsx";
import { getProviderTools } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { IconTile } from "../components/common/IconTile.jsx";
import { Text } from "../components/ui/Text.jsx";
export function WebsearchCallsBlockView({ calls }) {
  const { i18n, _ } = useLingui();
  const items = Array.isArray(calls) ? calls.filter(Boolean) : [];
  if (!items.length) return null;
  const found =
    (getProviderTools() || []).find(
      (providerTool) => providerTool.providerToolID === "PROVIDER_WEB_SEARCH",
    ) || null;
  return (
    <Stack data-element-id="websearch-calls-block" mb="2">
      {items.map((item, index) => {
        const description =
          typeof item?.description == "string" ? item.description : "";
        const query = typeof item?.query == "string" ? item.query : "";
        const status = typeof item?.status == "string" ? item.status : "";
        const searchLabel = description
          ? (function ({ description, i18n }) {
              const match = description.match(SEARCH_ACTION_PATTERN);
              if (match) {
                const [, query] = match;
                return i18n._({
                  id: "Ms8Yyg" /* Search "{query}" */,
                  values: {
                    query,
                  },
                });
              }
              const match2 = description.match(FIND_IN_PAGE_PATTERN);
              if (match2) {
                const [, pattern, url] = match2;
                return i18n._({
                  id: "9cDyAH" /* Find "{pattern}" in {url} */,
                  values: {
                    pattern,
                    url,
                  },
                });
              }
              const match3 = description.match(OPEN_ACTION_PATTERN);
              if (match3) {
                const [, url] = match3;
                return i18n._({
                  id: "lLEF7o" /* Open {url} */,
                  values: {
                    url,
                  },
                });
              }
              const match4 = description.match(READ_PAGE_PATTERN);
              if (match4) {
                const [, url] = match4;
                return i18n._({
                  id: "YaYh5W" /* Read page {url} */,
                  values: {
                    url,
                  },
                });
              }
              return description;
            })({
              description,
              i18n,
            })
          : (function ({ status, query, i18n }) {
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
            })({
              status,
              query,
              i18n,
            });
        return (
          <Row
            justify="start"
            gap="2"
            fullWidth
            mb="2"
            key={item?.id || `${index}:${query || description}`}
          >
            <IconTile>
              <PluginIcon size="extra-small" plugin={found} />
            </IconTile>
            <Row
              textSize="xs"
              className="text-slate-600 dark:text-slate-400"
              truncate
              fullWidth
              justify="start"
              gap="2"
            >
              <Text weight="semibold">
                {found?.title || <Trans id="waaE9P" /* Search Web */ />}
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
            </Row>
          </Row>
        );
      })}
    </Stack>
  );
}
