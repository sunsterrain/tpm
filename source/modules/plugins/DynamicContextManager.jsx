import "process";
import md5 from "md5";
import {
  fetchUrl,
  isPublicUrl,
} from "../state/PublicNetworkAddressValidation.jsx";
import { escapeJsonString } from "../ChatUtilities.jsx";
const EndpointsVariablesView = async ({
  endpoints,
  variables,
  withCache,
  maxLength,
  extraCacheKey = "",
  signal,
}) =>
  (
    await Promise.all(
      endpoints.slice(0, 10).map(async (endpoint) => {
        try {
          if (endpoint.source === "static")
            return {
              name: endpoint.name,
              text: interpolateVariables(endpoint.staticContent, variables),
            };
          const handleEndpointVariablesResult = await handleEndpointVariables({
            endpoint,
            variables,
            withCache,
            extraCacheKey,
            signal,
          });
          return {
            name: endpoint.name,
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
    .join("\n");
const handleEndpointVariables = async ({
  endpoint,
  variables = {},
  withCache,
  extraCacheKey,
  signal,
}) => {
  const requestBody = endpoint.hasBody ? endpoint.requestBody : undefined;
  const json =
    endpoint.hasBody && requestBody
      ? interpolateVariables(requestBody, variables)
      : undefined;
  const json2 = endpoint.requestHeaders
    ? interpolateVariables(endpoint.requestHeaders, variables)
    : undefined;
  if (json) {
    try {
      JSON.parse(json);
    } catch (error) {
      throw Error(`Invalid JSON in request body for endpoint ${endpoint.name}`);
    }
  }
  if (json2) {
    try {
      JSON.parse(json2);
    } catch (error) {
      throw Error(
        `Invalid JSON in request headers for endpoint ${endpoint.name}`,
      );
    }
  }
  const _ = interpolateVariables(endpoint.url, variables);
  try {
    if (!new URL(_).hostname)
      throw Error(`Invalid URL for endpoint ${endpoint.name}`);
  } catch (error) {
    throw Error(`Invalid URL for endpoint ${endpoint.name} (${_})`);
  }
  const options = {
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
  };
  const amount =
    (endpoint.name || "").substring(0, 100) +
    "-" +
    md5(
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
    );
  const withCache2 =
    endpoint.enableCache && endpoint.cacheDurationHours && withCache
      ? withCache
      : ({ fn }) => fn();
  const expireInSeconds =
    endpoint.cacheDurationHours * (endpoint.cacheDurationHours, 3600);
  return await withCache2({
    cacheKey: amount,
    cacheGroup: "DCE-" + endpoint.id,
    expireInSeconds,
    fn: async () => {
      if (!(await isPublicUrl(_)))
        throw Error(`URL not allowed for endpoint ${endpoint.name} (${_})`);
      const url = await fetchUrl(_, options);
      const text = await url.text();
      if (!url.ok)
        throw Error(
          "Request failed: " +
            (text || "(No response)") +
            "\nOpen the web console for more info.",
        );
      return text;
    },
  });
};
const interpolateVariables = (text, variables) =>
  text
    ? text.replace(/{(.+?)}/g, (match, variableName) => {
        const escapeJsonStringResult =
          typeof variables[variableName] == "string"
            ? escapeJsonString(variables[variableName])
            : typeof variables[variableName] == "object" ||
                typeof variables[variableName] == "array"
              ? JSON.stringify(variables[variableName])
              : variables[variableName];
        return escapeJsonStringResult !== undefined
          ? escapeJsonStringResult
          : match;
      })
    : text;
const MAX_DYNAMIC_CONTEXT_ENDPOINTS = 10;
export {
  EndpointsVariablesView,
  handleEndpointVariables,
  MAX_DYNAMIC_CONTEXT_ENDPOINTS,
};
