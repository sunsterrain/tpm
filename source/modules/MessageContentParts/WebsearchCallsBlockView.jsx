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
export function WebsearchCallsBlockView({ calls }) {
  let { i18n, _: a } = useLingui(),
    i = Array.isArray(calls) ? calls.filter(Boolean) : [];
  if (!i.length) return null;
  let l =
    (getProviderTools() || []).find(
      (e) => "PROVIDER_WEB_SEARCH" === e.providerToolID,
    ) || null;
  return (
    <div data-element-id="websearch-calls-block" className="mb-2">
      {i.map((e, a) => {
        let i = "string" == typeof e?.description ? e.description : "",
          r = "string" == typeof e?.query ? e.query : "",
          o = "string" == typeof e?.status ? e.status : "",
          d = i
            ? (function ({ description, i18n: t }) {
                let n = description.match(SEARCH_ACTION_PATTERN);
                if (n) {
                  let [, e] = n;
                  return t._({
                    id: "Ms8Yyg",
                    values: {
                      query: e,
                    },
                  });
                }
                let s = description.match(FIND_IN_PAGE_PATTERN);
                if (s) {
                  let [, e, n] = s;
                  return t._({
                    id: "9cDyAH",
                    values: {
                      pattern: e,
                      url: n,
                    },
                  });
                }
                let a = description.match(OPEN_ACTION_PATTERN);
                if (a) {
                  let [, e] = a;
                  return t._({
                    id: "lLEF7o",
                    values: {
                      url: e,
                    },
                  });
                }
                let i = description.match(READ_PAGE_PATTERN);
                if (i) {
                  let [, e] = i;
                  return t._({
                    id: "YaYh5W",
                    values: {
                      url: e,
                    },
                  });
                }
                return description;
              })({
                description: i,
                i18n,
              })
            : (function ({ status, query, i18n: n }) {
                return "completed" === status
                  ? query
                    ? n._({
                        id: "rpif_d",
                        values: {
                          query,
                        },
                      })
                    : n._({
                        id: "Lv5YgE",
                      })
                  : "in_progress" === status || "running" === status
                    ? query
                      ? n._({
                          id: "nBSB4s",
                          values: {
                            query,
                          },
                        })
                      : n._({
                          id: "WRNXKp",
                        })
                    : query
                      ? n._({
                          id: "5_P2-4",
                          values: {
                            query,
                          },
                        })
                      : n._({
                          id: "AD2cb3",
                        });
              })({
                status: o,
                query: r,
                i18n,
              });
        return (
          <div
            className="flex items-center justify-start gap-2 w-full mb-2"
            key={e?.id || `${a}:${r || i}`}
          >
            <div className="w-5 h-5 bg-gray-200 rounded-md flex-none flex items-center justify-center text-gray-500 transition-all group dark:bg-gray-700 overflow-hidden">
              <PluginIcon size="extra-small" plugin={l} />
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-400 truncate w-full flex items-center justify-start gap-2">
              <span className="font-semibold">
                {l?.title || <Trans id="waaE9P" />}
              </span>
              <span
                style={{
                  fontFeatureSettings: "tnum",
                  fontVariantNumeric: "tabular-nums",
                }}
                className="italic truncate"
              >
                {d}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
