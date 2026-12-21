let PluginVariableInterpolationApi;
let value = /{(\w+)}/,
  callback = (text) => {
    let [text2, ...items] = text.split("?"),
      joined = items.join("?"),
      parts = text2.split(/(?<![/])[/](?![/])/),
      part = parts[0],
      joined2 = parts.slice(1).join("/");
    return {
      domain: part,
      path: (joined2 ? "/" + joined2 : "") + (joined ? "?" + joined : ""),
    };
  },
  interpolatePluginVariables = (text, value2 = {}, value3) => {
    if (!text || "string" != typeof text) return "";
    let RegExpResult = RegExp(value, "g");
    return text.replace(RegExpResult, (value4, value5) => {
      let text2 = void 0 !== value2[value5] ? value2[value5] : value4;
      return value3?.urlEncoding ? encodeURIComponent(text2) : text2;
    });
  };
function parseAndReplaceJSON(text, value2) {
  let RegExpResult = RegExp(value, "g");
  return JSON.parse(
    text.replace(RegExpResult, (value3, value4) => {
      let value2Entry =
        "string" == typeof value2[value4]
          ? value2[value4].replace(
              /[\\"\u0000-\u001F\u2028\u2029]/g,
              function (text2) {
                switch (text2) {
                  case '"':
                    return '\\"';
                  case "\\":
                    return "\\\\";
                  case "\b":
                    return "\\b";
                  case "\f":
                    return "\\f";
                  case "\n":
                    return "\\n";
                  case "\r":
                    return "\\r";
                  case "	":
                    return "\\t";
                  case "\u2028":
                    return "\\u2028";
                  case "\u2029":
                    return "\\u2029";
                  default:
                    return (
                      "\\u" +
                      ("0000" + text2.charCodeAt(0).toString(16)).slice(-4)
                    );
                }
              },
            )
          : "object" == typeof value2[value4] ||
              "array" == typeof value2[value4]
            ? JSON.stringify(value2[value4])
            : value2[value4];
      return void 0 !== value2Entry ? value2Entry : value3;
    }),
  );
}
const parseURLAndReplaceVariables = ({ url, variables }) => {
  let { domain, path } = callback(url),
    trimmed = interpolatePluginVariables(domain, variables, {
      urlEncoding: false,
    }).trim();
  path &&
    (trimmed += interpolatePluginVariables(path, variables, {
      urlEncoding: true,
    }).trim());
  return trimmed;
};
PluginVariableInterpolationApi = {
  PLUGIN_VARIABLES_REGEX: value,
  parseAndReplaceJSON,
  parseURLAndReplaceVariables,
  replaceWithVariables: interpolatePluginVariables,
  splitBaseURLAndPath: callback,
};
export { PluginVariableInterpolationApi };
export {
  interpolatePluginVariables as replaceWithVariables,
  parseURLAndReplaceVariables,
  parseAndReplaceJSON,
};
