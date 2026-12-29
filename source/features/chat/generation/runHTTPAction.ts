import { readResponseText } from "./ModelResponse.ts";
import { fetchUrl } from "../../../shared/utils/PublicNetworkAddressValidation.ts";
import {
  parseURLAndReplaceVariables,
  parseAndReplaceJSON,
} from "../../plugins/PluginVariableInterpolation.ts";
import { ToolboxPayloads } from "../../plugins/ToolboxPayloads.ts";

export const runHTTPAction = async (
  httpAction: any,
  variables: Record<string, any>,
  {
    throwOnError,
    preRunCheck,
    passwordVariableNames = [],
  }: {
    throwOnError?: boolean;
    preRunCheck?: (request: {
      url: string;
      params: { method: any; headers: any; body: any };
    }) => void;
    passwordVariableNames?: any[];
  } = {},
) => {
  let resolvedHeaders;
  let resolvedRequestBody;
  const safeVariables = Object.fromEntries(
    Object.entries(variables || {}).filter(([key]) => !passwordVariableNames.includes(key)),
  );
  const {
    url,
    method,
    hasHeaders,
    hasBody,
    requestBody,
    requestBodyFormat = "json",
    requestHeaders,
    hasResultTransform,
    resultTransform,
  } = httpAction;
  const resolvedURL = parseURLAndReplaceVariables({
    url,
    variables,
  });
  if (!resolvedURL.startsWith("http://") && !resolvedURL.startsWith("https://"))
    throw Error("URL must start with http:// or https://");
  try {
    resolvedHeaders = {
      ...(requestBodyFormat === "form-data"
        ? {}
        : {
            "Content-Type": "application/json",
          }),
      ...(hasHeaders ? parseAndReplaceJSON(requestHeaders, variables) : {}),
    };
  } catch (error: any) {
    throw Error("Parsing request headers error:", error.message);
  }
  try {
    resolvedRequestBody = hasBody ? parseAndReplaceJSON(requestBody, variables) : undefined;
  } catch (error: any) {
    throw Error("Parsing request body error:", error.message);
  }
  let formData = resolvedRequestBody && JSON.stringify(resolvedRequestBody);
  if (resolvedRequestBody && requestBodyFormat === "form-data") {
    formData = new FormData();
    Object.keys(resolvedRequestBody).forEach((item) => {
      formData.append(item, resolvedRequestBody[item]);
    });
  }
  const params = {
    method,
    headers: resolvedHeaders,
    body: formData,
  };
  await preRunCheck?.({
    url: resolvedURL,
    params,
  });
  const response = await fetchUrl(resolvedURL, params);
  if (!response.ok) {
    let responseText;
    try {
      responseText = await readResponseText(response);
    } catch (error: any) {
      console.error("Error parsing HTTP response", error);
      throw Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }
    console.error("HTTP Error:", response.status, response.statusText);
    console.error("HTTP Response:", responseText);
    console.error("HTTP Request:", method, ToolboxPayloads(resolvedURL));
    throw Error(`Error: ${response.status} ${response.statusText}
Error response: ${responseText}`);
  }
  const responseText = await readResponseText(response);
  if (hasResultTransform && resultTransform) {
    try {
      if (resultTransform.engine === "jmes") {
        const { default: jmespath } = await import("jmespath");
        const parsed = JSON.parse(responseText);
        if (typeof parsed == "object") {
          parsed.__VARIABLES = safeVariables;
        }
        const transformed = jmespath.search(parsed, resultTransform.expression);
        if (transformed.__VARIABLES) {
          delete transformed.__VARIABLES;
        }
        return JSON.stringify(transformed, null, 2);
      }
      if (resultTransform.engine === "handlebars") {
        const handlebars = await import("handlebars");
        const parsed = JSON.parse(responseText);
        if (typeof parsed == "object") {
          parsed.__VARIABLES = safeVariables;
        }
        return handlebars.compile(resultTransform.templateString)(parsed);
      }
      throw Error(`Unsupported transform engine: ${resultTransform.engine}`);
    } catch (error: any) {
      console.error("Error transforming HTTP response", error);
      if (throwOnError) throw Error("Post-processing error: " + error.message);
    }
  }
  return responseText;
};
