import { escapeJsonString } from "../../shared/utils/text.ts";

export const PLUGIN_VARIABLES_REGEX = /{(\w+)}/;
const splitUrlTemplate = (text: string) => {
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

export const replaceWithVariables = (
  text: string,
  settingValues: Record<string, any> = {},
  options?: Record<string, any>,
) => {
  if (!text || typeof text != "string") return "";
  const pattern = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return text.replace(pattern, (match, variableName) => {
    const value = settingValues[variableName] !== undefined ? settingValues[variableName] : match;
    return options?.urlEncoding ? encodeURIComponent(value) : value;
  });
};

export function parseAndReplaceJSON(text: string, variables: Record<string, any>) {
  const pattern = RegExp(PLUGIN_VARIABLES_REGEX, "g");
  return JSON.parse(
    text.replace(pattern, (match, variableName) => {
      const escapedValue =
        typeof variables[variableName] == "string"
          ? escapeJsonString(variables[variableName])
          : typeof variables[variableName] == "object" ||
              (typeof variables[variableName] as string) == "array"
            ? JSON.stringify(variables[variableName])
            : variables[variableName];
      return escapedValue !== undefined ? escapedValue : match;
    }),
  );
}

export const parseURLAndReplaceVariables = ({
  url,
  variables,
}: {
  url: string;
  variables: Record<string, any>;
}) => {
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
