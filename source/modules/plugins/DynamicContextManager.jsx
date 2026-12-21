import * as ProcessImport from "process";
import * as Md5 from "md5";
import { fetchUrl } from "../state/PublicNetworkAddressValidation.jsx";
import { isPublicUrl } from "../state/PublicNetworkAddressValidation.jsx";
import { escapeJsonString } from "../ChatUtilities.jsx";
ProcessImport;
let EndpointsVariablesView = async ({
    endpoints,
    variables,
    withCache,
    maxLength,
    extraCacheKey = "",
    signal,
  }) =>
    (
      await Promise.all(
        endpoints.slice(0, 10).map(async (o) => {
          try {
            if ("static" === o.source)
              return {
                name: o.name,
                text: m(o.staticContent, variables),
              };
            let u = await handleEndpointVariables({
              endpoint: o,
              variables,
              withCache,
              extraCacheKey,
              signal,
            });
            return {
              name: o.name,
              text: u,
            };
          } catch (error) {
            if ("AbortError" === error.name) throw error;
            console.error("endpoint failed", error);
            return null;
          }
        }),
      )
    )
      .filter(Boolean)
      .map(({ name, text }) =>
        [
          `<CONTEXT name="${name}">`,
          maxLength ? text.substring(0, maxLength) : text,
          "</CONTEXT>",
        ].join("\n"),
      )
      .join("\n"),
  handleEndpointVariables = async ({
    endpoint,
    variables = {},
    withCache,
    extraCacheKey,
    signal,
  }) => {
    let g = endpoint.hasBody ? endpoint.requestBody : void 0,
      f = endpoint.hasBody && g ? m(g, variables) : void 0,
      y = endpoint.requestHeaders
        ? m(endpoint.requestHeaders, variables)
        : void 0;
    if (f)
      try {
        JSON.parse(f);
      } catch (error) {
        throw Error(
          `Invalid JSON in request body for endpoint ${endpoint.name}`,
        );
      }
    if (y)
      try {
        JSON.parse(y);
      } catch (error) {
        throw Error(
          `Invalid JSON in request headers for endpoint ${endpoint.name}`,
        );
      }
    let _ = m(endpoint.url, variables);
    try {
      if (!new URL(_).hostname)
        throw Error(`Invalid URL for endpoint ${endpoint.name}`);
    } catch (error) {
      throw Error(`Invalid URL for endpoint ${endpoint.name} (${_})`);
    }
    let b = {
        signal,
        method: endpoint.method,
        headers: {
          ...(endpoint.hasHeaders ? JSON.parse(y) : {}),
          ...(endpoint.hasBody
            ? {
                "Content-Type": "application/json",
              }
            : {}),
        },
        ...("POST" === endpoint.method
          ? {
              body: f,
            }
          : {}),
      },
      w =
        (endpoint.name || "").substring(0, 100) +
        "-" +
        (0, Md5.default)(
          JSON.stringify(
            [
              extraCacheKey,
              endpoint.id,
              _,
              endpoint.method,
              variables?.userID,
              ...("REFRESH_PER_CHAT" === endpoint.cacheRefreshPolicy
                ? [variables?.chatID]
                : []),
              ...("REFRESH_PER_MESSAGE" === endpoint.cacheRefreshPolicy
                ? [variables?.lastUserMessage]
                : []),
            ].filter(Boolean),
          ),
        ),
      S =
        endpoint.enableCache && endpoint.cacheDurationHours && withCache
          ? withCache
          : ({ fn: o }) => o(),
      x = endpoint.cacheDurationHours * (endpoint.cacheDurationHours, 3600);
    return await S({
      cacheKey: w,
      cacheGroup: "DCE-" + endpoint.id,
      expireInSeconds: x,
      fn: async () => {
        if (!(await isPublicUrl(_)))
          throw Error(`URL not allowed for endpoint ${endpoint.name} (${_})`);
        let s = await fetchUrl(_, b),
          c = await s.text();
        if (!s.ok)
          throw Error(
            "Request failed: " +
              (c || "(No response)") +
              "\nOpen the web console for more info.",
          );
        return c;
      },
    });
  },
  m = (o, s) =>
    o
      ? o.replace(/{(.+?)}/g, (o, l) => {
          let u =
            "string" == typeof s[l]
              ? escapeJsonString(s[l])
              : "object" == typeof s[l] || "array" == typeof s[l]
                ? JSON.stringify(s[l])
                : s[l];
          return void 0 !== u ? u : o;
        })
      : o;
const MAX_DYNAMIC_CONTEXT_ENDPOINTS = 10;
export {
  EndpointsVariablesView,
  handleEndpointVariables,
  MAX_DYNAMIC_CONTEXT_ENDPOINTS,
};
