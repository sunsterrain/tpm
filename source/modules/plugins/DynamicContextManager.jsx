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
        endpoints.slice(0, 10).map(async (item) => {
          try {
            if (item.source === "static")
              return {
                name: item.name,
                text: callback2(item.staticContent, variables),
              };
            let handleEndpointVariablesResult = await handleEndpointVariables({
              endpoint: item,
              variables,
              withCache,
              extraCacheKey,
              signal,
            });
            return {
              name: item.name,
              text: handleEndpointVariablesResult,
            };
          } catch (error) {
            if (error.name === "AbortError") throw error;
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
    let requestBody = endpoint.hasBody ? endpoint.requestBody : undefined,
      json =
        endpoint.hasBody && requestBody
          ? callback2(requestBody, variables)
          : undefined,
      json2 = endpoint.requestHeaders
        ? callback2(endpoint.requestHeaders, variables)
        : undefined;
    if (json)
      try {
        JSON.parse(json);
      } catch (error) {
        throw Error(
          `Invalid JSON in request body for endpoint ${endpoint.name}`,
        );
      }
    if (json2)
      try {
        JSON.parse(json2);
      } catch (error) {
        throw Error(
          `Invalid JSON in request headers for endpoint ${endpoint.name}`,
        );
      }
    let _ = callback2(endpoint.url, variables);
    try {
      if (!new URL(_).hostname)
        throw Error(`Invalid URL for endpoint ${endpoint.name}`);
    } catch (error) {
      throw Error(`Invalid URL for endpoint ${endpoint.name} (${_})`);
    }
    let options = {
        signal,
        method: endpoint.method,
        headers: {
          ...(endpoint.hasHeaders ? JSON.parse(json2) : {}),
          ...(endpoint.hasBody
            ? {
                "Content-Type": "application/json",
              }
            : {}),
        },
        ...(endpoint.method === "POST"
          ? {
              body: json,
            }
          : {}),
      },
      amount =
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
              ...(endpoint.cacheRefreshPolicy === "REFRESH_PER_CHAT"
                ? [variables?.chatID]
                : []),
              ...(endpoint.cacheRefreshPolicy === "REFRESH_PER_MESSAGE"
                ? [variables?.lastUserMessage]
                : []),
            ].filter(Boolean),
          ),
        ),
      callback =
        endpoint.enableCache && endpoint.cacheDurationHours && withCache
          ? withCache
          : ({ fn: fn }) => fn(),
      amount2 =
        endpoint.cacheDurationHours * (endpoint.cacheDurationHours, 3600);
    return await callback({
      cacheKey: amount,
      cacheGroup: "DCE-" + endpoint.id,
      expireInSeconds: amount2,
      fn: async () => {
        if (!(await isPublicUrl(_)))
          throw Error(`URL not allowed for endpoint ${endpoint.name} (${_})`);
        let url = await fetchUrl(_, options),
          text = await url.text();
        if (!url.ok)
          throw Error(
            "Request failed: " +
              (text || "(No response)") +
              "\nOpen the web console for more info.",
          );
        return text;
      },
    });
  },
  callback2 = (text, variables) =>
    text
      ? text.replace(/{(.+?)}/g, (value, value2) => {
          let escapeJsonStringResult =
            typeof variables[value2] == "string"
              ? escapeJsonString(variables[value2])
              : typeof variables[value2] == "object" ||
                  typeof variables[value2] == "array"
                ? JSON.stringify(variables[value2])
                : variables[value2];
          return escapeJsonStringResult !== undefined
            ? escapeJsonStringResult
            : value;
        })
      : text;
const MAX_DYNAMIC_CONTEXT_ENDPOINTS = 10;
export {
  EndpointsVariablesView,
  handleEndpointVariables,
  MAX_DYNAMIC_CONTEXT_ENDPOINTS,
};
