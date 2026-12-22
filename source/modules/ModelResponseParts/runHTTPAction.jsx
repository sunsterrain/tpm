import {
  readResponseText,
  ToolboxPayloadsSection1Binding2,
} from "../ModelResponse.jsx";
import { fetchUrl } from "../state/PublicNetworkAddressValidation.jsx";
import {
  parseURLAndReplaceVariables,
  parseAndReplaceJSON,
} from "../plugins/PluginVariableInterpolation.jsx";
export const runHTTPAction = async (
  value,
  value2,
  { throwOnError, preRunCheck, passwordVariableNames = [] } = {},
) => {
  let options,
    value3,
    value4 = Object.fromEntries(
      Object.entries(value2 || {}).filter(
        ([value5]) => !passwordVariableNames.includes(value5),
      ),
    ),
    {
      url,
      method,
      hasHeaders,
      hasBody,
      requestBody,
      requestBodyFormat = "json",
      requestHeaders,
      hasResultTransform,
      resultTransform,
    } = value,
    uRLAndReplaceVariables = parseURLAndReplaceVariables({
      url,
      variables: value2,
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
      ...(hasHeaders ? parseAndReplaceJSON(requestHeaders, value2) : {}),
    };
  } catch (error2) {
    throw Error("Parsing request headers error:", error2.message);
  }
  try {
    value3 = hasBody ? parseAndReplaceJSON(requestBody, value2) : undefined;
  } catch (error2) {
    throw Error("Parsing request body error:", error2.message);
  }
  let value6 = value3 && JSON.stringify(value3);
  if (value3 && requestBodyFormat === "form-data") {
    value6 = new FormData();
    Object.keys(value3).forEach((item) => {
      value6.append(item, value3[item]);
    });
  }
  let options2 = {
    method,
    headers: options,
    body: value6,
  };
  await preRunCheck?.({
    url: uRLAndReplaceVariables,
    params: options2,
  });
  let url2 = await fetchUrl(uRLAndReplaceVariables, options2);
  if (!url2.ok) {
    let value5;
    try {
      value5 = await readResponseText(url2);
    } catch (error2) {
      console.error("Error parsing HTTP response", error2);
      throw Error(`HTTP Error: ${url2.status} ${url2.statusText}`);
    }
    console.error("HTTP Error:", url2.status, url2.statusText);
    console.error("HTTP Response:", value5);
    console.error(
      "HTTP Request:",
      method,
      (0, ToolboxPayloadsSection1Binding2.f)(uRLAndReplaceVariables),
    );
    throw Error(`Error: ${url2.status} ${url2.statusText}
Error response: ${value5}`);
  }
  let responseText = await readResponseText(url2);
  if (hasResultTransform && resultTransform)
    try {
      if (resultTransform.engine === "jmes") {
        let { default: default2 } = await import("jmespath"),
          parsed = JSON.parse(responseText);
        typeof parsed == "object" && (parsed.__VARIABLES = value4);
        let value5 = default2.search(parsed, resultTransform.expression);
        value5.__VARIABLES && delete value5.__VARIABLES;
        return JSON.stringify(value5, null, 2);
      }
      if (resultTransform.engine === "handlebars") {
        let value5 = await import("handlebars"),
          parsed = JSON.parse(responseText);
        typeof parsed == "object" && (parsed.__VARIABLES = value4);
        return value5.compile(resultTransform.templateString)(parsed);
      }
      throw Error(`Unsupported transform engine: ${resultTransform.engine}`);
    } catch (error2) {
      console.error("Error transforming HTTP response", error2);
      if (throwOnError) throw Error("Post-processing error: " + error2.message);
    }
  return responseText;
};
