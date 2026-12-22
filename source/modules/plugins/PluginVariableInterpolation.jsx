const PLUGIN_VARIABLES_REGEX = /{(\w+)}/;
const splitUrlTemplate = (text) => {
  const [text2, ...items] = text.split("?");
  const joined = items.join("?");
  const parts = text2.split(/(?<![/])[/](?![/])/);
  const part = parts[0];
  const joined2 = parts.slice(1).join("/");
  return {
    domain: part,
    path: (joined2 ? "/" + joined2 : "") + (joined ? "?" + joined : ""),
  };
};
const interpolatePluginVariables = (text, settingValues = {}, value3) => {
  if (!text || typeof text != "string") return "";
  const RegExpResult = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return text.replace(RegExpResult, (match, value5) => {
    const match2 =
      settingValues[value5] !== undefined ? settingValues[value5] : match;
    return value3?.urlEncoding ? encodeURIComponent(match2) : match2;
  });
};
function parseAndReplaceJSON(text, variables) {
  const RegExpResult = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return JSON.parse(
    text.replace(RegExpResult, (match, value4) => {
      const value2Entry =
        typeof variables[value4] == "string"
          ? variables[value4].replace(
              /[\\"\u0000-\u001F\u2028\u2029]/g,
              function (match) {
                switch (match) {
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
                      ("0000" + match.charCodeAt(0).toString(16)).slice(-4)
                    );
                }
              },
            )
          : typeof variables[value4] == "object" ||
              typeof variables[value4] == "array"
            ? JSON.stringify(variables[value4])
            : variables[value4];
      return value2Entry !== undefined ? value2Entry : match;
    }),
  );
}
const parseURLAndReplaceVariables = ({ url, variables }) => {
  const { domain, path } = splitUrlTemplate(url);
  let trimmed = interpolatePluginVariables(domain, variables, {
    urlEncoding: false,
  }).trim();
  if (path) {
    trimmed += interpolatePluginVariables(path, variables, {
      urlEncoding: true,
    }).trim();
  }
  return trimmed;
};
export {
  interpolatePluginVariables as replaceWithVariables,
  parseURLAndReplaceVariables,
  parseAndReplaceJSON,
};
export { PLUGIN_VARIABLES_REGEX };
