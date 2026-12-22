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
import { IconTile } from "../components/common/IconTile.jsx";
import { Text } from "../components/ui/Text.jsx";
export function WebsearchCallsBlockView({ calls }) {
  let { i18n, _: _ } = useLingui(),
    items = Array.isArray(calls) ? calls.filter(Boolean) : [];
  if (!items.length) return null;
  let found =
    (getProviderTools() || []).find(
      (item) => "PROVIDER_WEB_SEARCH" === item.providerToolID,
    ) || null;
  return (
    <Stack data-element-id="websearch-calls-block" mb="2">
      {items.map((item, index) => {
        let description2 =
            "string" == typeof item?.description ? item.description : "",
          query2 = "string" == typeof item?.query ? item.query : "",
          status2 = "string" == typeof item?.status ? item.status : "",
          value = description2
            ? (function ({ description, i18n: i18n2 }) {
                let match = description.match(SEARCH_ACTION_PATTERN);
                if (match) {
                  let [, value2] = match;
                  return i18n2._({
                    id: "Ms8Yyg",
                    values: {
                      query: value2,
                    },
                  });
                }
                let match2 = description.match(FIND_IN_PAGE_PATTERN);
                if (match2) {
                  let [, value2, value3] = match2;
                  return i18n2._({
                    id: "9cDyAH",
                    values: {
                      pattern: value2,
                      url: value3,
                    },
                  });
                }
                let match3 = description.match(OPEN_ACTION_PATTERN);
                if (match3) {
                  let [, value2] = match3;
                  return i18n2._({
                    id: "lLEF7o",
                    values: {
                      url: value2,
                    },
                  });
                }
                let match4 = description.match(READ_PAGE_PATTERN);
                if (match4) {
                  let [, value2] = match4;
                  return i18n2._({
                    id: "YaYh5W",
                    values: {
                      url: value2,
                    },
                  });
                }
                return description;
              })({
                description: description2,
                i18n,
              })
            : (function ({ status, query, i18n: i18n2 }) {
                return "completed" === status
                  ? query
                    ? i18n2._({
                        id: "rpif_d",
                        values: {
                          query,
                        },
                      })
                    : i18n2._({
                        id: "Lv5YgE",
                      })
                  : "in_progress" === status || "running" === status
                    ? query
                      ? i18n2._({
                          id: "nBSB4s",
                          values: {
                            query,
                          },
                        })
                      : i18n2._({
                          id: "WRNXKp",
                        })
                    : query
                      ? i18n2._({
                          id: "5_P2-4",
                          values: {
                            query,
                          },
                        })
                      : i18n2._({
                          id: "AD2cb3",
                        });
              })({
                status: status2,
                query: query2,
                i18n,
              });
        return (
          <Stack
            layout="row"
            align="center"
            justify="start"
            gap="2"
            fullWidth
            mb="2"
            key={item?.id || `${index}:${query2 || description2}`}
          >
            <IconTile>
              <PluginIcon size="extra-small" plugin={found} />
            </IconTile>
            <Stack
              textSize="xs"
              className="text-slate-600 dark:text-slate-400"
              truncate
              fullWidth
              layout="row"
              align="center"
              justify="start"
              gap="2"
            >
              <Text weight="semibold">
                {found?.title || <Trans id="waaE9P" />}
              </Text>
              <Text
                style={{
                  fontFeatureSettings: "tnum",
                  fontVariantNumeric: "tabular-nums",
                }}
                italic
                truncate
              >
                {value}
              </Text>
            </Stack>
          </Stack>
        );
      })}
    </Stack>
  );
}
