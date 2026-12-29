import type { DynamicContextEndpoint } from "../../shared/types";
import md5 from "md5";
import { fetchUrl, isPublicUrl } from "../../shared/utils/PublicNetworkAddressValidation.ts";
import { escapeJsonString } from "../../shared/utils/text.ts";

export const fetchDynamicContextEndpoints = async ({
  endpoints,
  variables,
  withCache,
  maxLength,
  extraCacheKey = "",
  signal,
}: {
  endpoints: any[];
  variables: Record<string, any>;
  withCache: any;
  maxLength?: number;
  extraCacheKey?: string;
  signal: AbortSignal;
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
          const endpointVariables = await requestDynamicContext({
            endpoint,
            variables,
            withCache,
            extraCacheKey,
            signal,
          });
          return {
            name: endpoint.name,
            text: endpointVariables,
          };
        } catch (error: any) {
          if (error.name === "AbortError") throw error;
          console.error("endpoint failed", error);
          return null;
        }
      }),
    )
  )
    .filter(Boolean)
    .map(({ name, text }: any) =>
      [
        `<CONTEXT name="${name}">`,
        maxLength ? text.substring(0, maxLength) : text,
        "</CONTEXT>",
      ].join("\n"),
    )
    .join("\n");

export const requestDynamicContext = async ({
  endpoint,
  variables = {},
  withCache,
  extraCacheKey,
  signal,
}: {
  endpoint: DynamicContextEndpoint;
  variables?: Record<string, any>;
  withCache: any;
  extraCacheKey: string;
  signal: AbortSignal;
}) => {
  const requestBody = endpoint.hasBody ? endpoint.requestBody : undefined;
  const queryJSON =
    endpoint.hasBody && requestBody ? interpolateVariables(requestBody, variables) : undefined;
  const headersJSON = endpoint.requestHeaders
    ? interpolateVariables(endpoint.requestHeaders, variables)
    : undefined;
  if (queryJSON) {
    try {
      JSON.parse(queryJSON);
    } catch (error: any) {
      throw Error(`Invalid JSON in request body for endpoint ${endpoint.name}`);
    }
  }
  if (headersJSON) {
    try {
      JSON.parse(headersJSON);
    } catch (error: any) {
      throw Error(`Invalid JSON in request headers for endpoint ${endpoint.name}`);
    }
  }
  const endpointURL = interpolateVariables(endpoint.url!, variables);
  try {
    if (!new URL(endpointURL).hostname) throw Error(`Invalid URL for endpoint ${endpoint.name}`);
  } catch (error: any) {
    throw Error(`Invalid URL for endpoint ${endpoint.name} (${endpointURL})`);
  }
  const options = {
    signal,
    method: endpoint.method,
    headers: {
      ...(endpoint.hasHeaders ? JSON.parse(headersJSON!) : {}),
      ...(endpoint.hasBody
        ? {
            "Content-Type": "application/json",
          }
        : {}),
    },
    ...(endpoint.method === "POST"
      ? {
          body: queryJSON,
        }
      : {}),
  };
  const cacheKey =
    (endpoint.name || "").substring(0, 100) +
    "-" +
    md5(
      JSON.stringify(
        [
          extraCacheKey,
          endpoint.id,
          endpointURL,
          endpoint.method,
          variables?.userID,
          ...(endpoint.cacheRefreshPolicy === "REFRESH_PER_CHAT" ? [variables?.chatID] : []),
          ...(endpoint.cacheRefreshPolicy === "REFRESH_PER_MESSAGE"
            ? [variables?.lastUserMessage]
            : []),
        ].filter(Boolean),
      ),
    );
  const cache =
    endpoint.enableCache && endpoint.cacheDurationHours && withCache
      ? withCache
      : ({ fn }: { fn: () => void }) => fn();
  const expireInSeconds = endpoint.cacheDurationHours! * 3600;
  return await cache({
    cacheKey,
    cacheGroup: "DCE-" + endpoint.id,
    expireInSeconds,
    fn: async () => {
      if (!(await isPublicUrl(endpointURL)))
        throw Error(`URL not allowed for endpoint ${endpoint.name} (${endpointURL})`);
      const url = await fetchUrl(endpointURL, options);
      const responseText = await url.text();
      if (!url.ok)
        throw Error(
          "Request failed: " +
            (responseText || "(No response)") +
            "\nOpen the web console for more info.",
        );
      return responseText;
    },
  });
};

const interpolateVariables = (text: string, variables: Record<string, any>) =>
  text
    ? text.replace(/{(.+?)}/g, (match, variableName) => {
        const escapeJsonStringResult =
          typeof variables[variableName] == "string"
            ? escapeJsonString(variables[variableName])
            : typeof variables[variableName] == "object" ||
                (typeof variables[variableName] as string) == "array"
              ? JSON.stringify(variables[variableName])
              : variables[variableName];
        return escapeJsonStringResult !== undefined ? escapeJsonStringResult : match;
      })
    : text;

export const MAX_DYNAMIC_CONTEXT_ENDPOINTS = 10;
