import { readResponseText, undefinedBinding } from "../ModelResponse.jsx";
import { fetchUrl } from "../state/PublicNetworkAddressValidation.jsx";
import {
  parseURLAndReplaceVariables,
  parseAndReplaceJSON,
} from "../plugins/PluginVariableInterpolation.jsx";
export const runHTTPAction = async (
  o,
  s,
  { throwOnError, preRunCheck, passwordVariableNames = [] } = {},
) => {
  let d,
    p,
    m = Object.fromEntries(
      Object.entries(s || {}).filter(
        ([o]) => !passwordVariableNames.includes(o),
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
    } = o,
    v = parseURLAndReplaceVariables({
      url,
      variables: s,
    });
  if (!v.startsWith("http://") && !v.startsWith("https://"))
    throw Error("URL must start with http:// or https://");
  try {
    d = {
      ...("form-data" === requestBodyFormat
        ? {}
        : {
            "Content-Type": "application/json",
          }),
      ...(hasHeaders ? parseAndReplaceJSON(requestHeaders, s) : {}),
    };
  } catch (error2) {
    throw Error("Parsing request headers error:", error2.message);
  }
  try {
    p = hasBody ? parseAndReplaceJSON(requestBody, s) : void 0;
  } catch (error2) {
    throw Error("Parsing request body error:", error2.message);
  }
  let E = p && JSON.stringify(p);
  if (p && "form-data" === requestBodyFormat) {
    E = new FormData();
    Object.keys(p).forEach((o) => {
      E.append(o, p[o]);
    });
  }
  let A = {
    method,
    headers: d,
    body: E,
  };
  await preRunCheck?.({
    url: v,
    params: A,
  });
  let k = await fetchUrl(v, A);
  if (!k.ok) {
    let o;
    try {
      o = await readResponseText(k);
    } catch (error2) {
      console.error("Error parsing HTTP response", error2);
      throw Error(`HTTP Error: ${k.status} ${k.statusText}`);
    }
    console.error("HTTP Error:", k.status, k.statusText);
    console.error("HTTP Response:", o);
    console.error("HTTP Request:", method, (0, undefinedBinding.f)(v));
    throw Error(`Error: ${k.status} ${k.statusText}
Error response: ${o}`);
  }
  let I = await readResponseText(k);
  if (hasResultTransform && resultTransform)
    try {
      if ("jmes" === resultTransform.engine) {
        let { default: o } = await import("jmespath"),
          s = JSON.parse(I);
        "object" == typeof s && (s.__VARIABLES = m);
        let l = o.search(s, resultTransform.expression);
        l.__VARIABLES && delete l.__VARIABLES;
        return JSON.stringify(l, null, 2);
      }
      if ("handlebars" === resultTransform.engine) {
        let o = await import("handlebars"),
          s = JSON.parse(I);
        "object" == typeof s && (s.__VARIABLES = m);
        return o.compile(resultTransform.templateString)(s);
      }
      throw Error(`Unsupported transform engine: ${resultTransform.engine}`);
    } catch (error2) {
      console.error("Error transforming HTTP response", error2);
      if (throwOnError) throw Error("Post-processing error: " + error2.message);
    }
  return I;
};
