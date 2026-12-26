export const PLUGIN_VARIABLES_REGEX = /{(\w+)}/;
const splitUrlTemplate = (text) => {
  const [variableExpression, ...items] = text.split("?");
  const query = items.join("?");
  const parts = variableExpression.split(/(?<![/])[/](?![/])/);
  const variableDomain = parts[0];
  const path = parts.slice(1).join("/");
  return {
    domain: variableDomain,
    path: (path ? "/" + path : "") + (query ? "?" + query : ""),
  };
};

export const replaceWithVariables = (text, settingValues = {}, options) => {
  if (!text || typeof text != "string") return "";
  const pattern = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return text.replace(pattern, (match, variableName) => {
    const value =
      settingValues[variableName] !== undefined
        ? settingValues[variableName]
        : match;
    return options?.urlEncoding ? encodeURIComponent(value) : value;
  });
};

export function parseAndReplaceJSON(text, variables) {
  const pattern = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return JSON.parse(
    text.replace(pattern, (match, variableName) => {
      const escapedValue =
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
      return escapedValue !== undefined ? escapedValue : match;
    }),
  );
}

export const parseURLAndReplaceVariables = ({ url, variables }) => {
  const { domain, path } = splitUrlTemplate(url);
  let trimmed = replaceWithVariables(domain, variables, {
    urlEncoding: false,
  }).trim();
  if (path) {
    trimmed += replaceWithVariables(path, variables, {
      urlEncoding: true,
    }).trim();
  }
  return trimmed;
};
