import { readResponseText } from "../ModelResponse.jsx";
import { fetchUrl } from "../state/PublicNetworkAddressValidation.jsx";
import {
  parseURLAndReplaceVariables,
  parseAndReplaceJSON,
} from "../plugins/PluginVariableInterpolation.jsx";
import { ToolboxPayloads } from "../ToolboxPayloads.jsx";
export const runHTTPAction = async (
  httpAction,
  variables,
  { throwOnError, preRunCheck, passwordVariableNames = [] } = {},
) => {
  let options;
  let value3;
  const value4 = Object.fromEntries(
    Object.entries(variables || {}).filter(
      ([key]) => !passwordVariableNames.includes(key),
    ),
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
  const uRLAndReplaceVariables = parseURLAndReplaceVariables({
    url,
    variables,
  });
  if (
    !uRLAndReplaceVariables.startsWith("http://") &&
    !uRLAndReplaceVariables.startsWith("https://")
  )
    throw Error("URL must start with http:// or https://");
  try {
    options = {
      ...(requestBodyFormat === "form-data"
        ? {}
        : {
            "Content-Type": "application/json",
          }),
      ...(hasHeaders ? parseAndReplaceJSON(requestHeaders, variables) : {}),
    };
  } catch (error) {
    throw Error("Parsing request headers error:", error.message);
  }
  try {
    value3 = hasBody ? parseAndReplaceJSON(requestBody, variables) : undefined;
  } catch (error) {
    throw Error("Parsing request body error:", error.message);
  }
  let formData = value3 && JSON.stringify(value3);
  if (value3 && requestBodyFormat === "form-data") {
    formData = new FormData();
    Object.keys(value3).forEach((item) => {
      formData.append(item, value3[item]);
    });
  }
  const params = {
    method,
    headers: options,
    body: formData,
  };
  await preRunCheck?.({
    url: uRLAndReplaceVariables,
    params,
  });
  const url2 = await fetchUrl(uRLAndReplaceVariables, params);
  if (!url2.ok) {
    let responseText;
    try {
      responseText = await readResponseText(url2);
    } catch (error) {
      console.error("Error parsing HTTP response", error);
      throw Error(`HTTP Error: ${url2.status} ${url2.statusText}`);
    }
    console.error("HTTP Error:", url2.status, url2.statusText);
    console.error("HTTP Response:", responseText);
    console.error(
      "HTTP Request:",
      method,
      ToolboxPayloads(uRLAndReplaceVariables),
    );
    throw Error(`Error: ${url2.status} ${url2.statusText}
Error response: ${responseText}`);
  }
  const responseText = await readResponseText(url2);
  if (hasResultTransform && resultTransform) {
    try {
      if (resultTransform.engine === "jmes") {
        const { default: default2 } = await import("jmespath");
        const parsed = JSON.parse(responseText);
        if (typeof parsed == "object") {
          parsed.__VARIABLES = value4;
        }
        const parsed2 = default2.search(parsed, resultTransform.expression);
        if (parsed2.__VARIABLES) {
          delete parsed2.__VARIABLES;
        }
        return JSON.stringify(parsed2, null, 2);
      }
      if (resultTransform.engine === "handlebars") {
        const value5 = await import("handlebars");
        const parsed = JSON.parse(responseText);
        if (typeof parsed == "object") {
          parsed.__VARIABLES = value4;
        }
        return value5.compile(resultTransform.templateString)(parsed);
      }
      throw Error(`Unsupported transform engine: ${resultTransform.engine}`);
    } catch (error) {
      console.error("Error transforming HTTP response", error);
      if (throwOnError) throw Error("Post-processing error: " + error.message);
    }
  }
  return responseText;
};
