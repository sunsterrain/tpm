const PLUGIN_VARIABLES_REGEX = /{(\w+)}/;
const splitUrlTemplate = (text) => {
  const [variableExpression, ...items] = text.split("?");
  const joined = items.join("?");
  const parts = variableExpression.split(/(?<![/])[/](?![/])/);
  const part = parts[0];
  const joined2 = parts.slice(1).join("/");
  return {
    domain: part,
    path: (joined2 ? "/" + joined2 : "") + (joined ? "?" + joined : ""),
  };
};
const interpolatePluginVariables = (text, settingValues = {}, options) => {
  if (!text || typeof text != "string") return "";
  const RegExpResult = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return text.replace(RegExpResult, (match, variableName) => {
    const match2 =
      settingValues[variableName] !== undefined
        ? settingValues[variableName]
        : match;
    return options?.urlEncoding ? encodeURIComponent(match2) : match2;
  });
};
function parseAndReplaceJSON(text, variables) {
  const RegExpResult = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return JSON.parse(
    text.replace(RegExpResult, (match, variableName) => {
      const value2Entry =
        typeof variables[variableName] == "string"
          ? variables[variableName].replace(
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
          : typeof variables[variableName] == "object" ||
              typeof variables[variableName] == "array"
            ? JSON.stringify(variables[variableName])
            : variables[variableName];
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
