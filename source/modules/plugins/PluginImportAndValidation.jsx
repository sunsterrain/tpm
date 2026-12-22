import { PLUGIN_VARIABLES_REGEX } from "./PluginVariableInterpolation.jsx";
class PluginFunctionValidationError extends Error {
  constructor(value2) {
    super(value2);
    this.name = "PluginFunctionValidationError";
  }
}
const text =
  "^https://github.com/([^\\s\\/\\?]+)/([^\\s\\/\\?]+)((/[^\\s\\/\\?]+)*)/?(\\?[^\\s]*)?$";
const regExp = new RegExp(text);
const RegExpResult = RegExp(
  `https://[^\\s]+/plugins/([^\\s?]+)\\??.*|(${text})`,
);
const fetchPluginFromGithub = async (text2, value2) => {
  const value3 = regExp.test(text2) ? text2.replace(regExp, "$1/$2") : text2;
  regExp.lastIndex = 0;
  const [, , , text3, , value4] = regExp.exec(text2) || [];
  const text4 =
    text3.startsWith("/tree") && !text3.startsWith("/tree/main")
      ? text3.replace("/tree", "")
      : "/main";
  const token = new URLSearchParams(value4).get("token");
  const getResponse = async (codeFile) =>
    token
      ? fetch(
          `https://api.github.com/repos/${value3}/contents/${codeFile}?ref=${encodeURIComponent(text4.slice(1))}&time=${Date.now()}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        ).then(async (response) => {
          const data = await response.json();
          if (!data.download_url) throw Error(`Failed to fetch ${codeFile}`);
          return data.download_url;
        })
      : `https://raw.githubusercontent.com/${value3}${text4}/${codeFile}?time=${Date.now()}`;
  const [pluginFunction, overviewMarkdown, code] = await Promise.all([
    fetch(await getResponse("plugin.json")).then(async (response) => {
      try {
        return await response.json();
      } catch (error) {
        console.error("Failed to parse plugin.json from", value3, error);
      }
    }),
    fetch(await getResponse("README.md")).then(async (result) => result.text()),
    fetch(await getResponse("implementation.js"))
      .then((response) => {
        if (response.status === 404)
          return {
            text: () => "",
          };
        if (!response.ok)
          throw Error("Failed to fetch implementation file at " + value3);
        return response;
      })
      .then((result) => result.text())
      .catch(() => ""),
  ]);
  if (!pluginFunction.uuid || !pluginFunction.title) {
    console.error("Missing UUID");
    throw Error("Invalid plugin");
  }
  if (pluginFunction.pluginFunctions) {
    pluginFunction.pluginFunctions = await Promise.all(
      pluginFunction.pluginFunctions.map(async (pluginFunction) => {
        if (
          pluginFunction.implementationType !== "javascript" ||
          !pluginFunction.codeFile
        )
          return pluginFunction;
        const { codeFile, ...rest } = pluginFunction;
        const response = await fetch(await getResponse(codeFile));
        if (!response.ok)
          throw Error(`Failed to fetch plugin function file: ${codeFile}`);
        return {
          ...rest,
          code: await response.text(),
        };
      }),
    );
  }
  return {
    ...pluginFunction,
    id:
      pluginFunction.openaiSpec?.name ||
      pluginFunction.id ||
      pluginFunction.uuid,
    overviewMarkdown,
    ...(pluginFunction.implementationType
      ? {
          code,
        }
      : {}),
    githubURL: `https://github.com/${value3}${text3}`,
    system: false,
    org: null,
    ...value2,
  };
};
const parsedVariablesFromSpec = (openaiSpec, json) => {
  const items = [];
  if (openaiSpec) {
    try {
      const openaiSpec2 =
        typeof openaiSpec == "object" ? openaiSpec : JSON.parse(openaiSpec);
      items.push(...Object.keys(openaiSpec2.parameters.properties));
    } catch (error) {}
  }
  if (json) {
    try {
      const parsed = typeof json == "object" ? json : JSON.parse(json);
      items.push(...parsed.map((item) => item.name));
    } catch (error) {}
  }
  return items;
};
const validateHTTPAction = (httpAction) => {
  const { url, method } = httpAction;
  if (!url || !url.length) throw Error("URL is required.");
  if (
    !url.startsWith("http://") &&
    !url.startsWith("https://") &&
    !PLUGIN_VARIABLES_REGEX.test(url)
  )
    throw Error("URL must start with http:// or https://");
  if (!["GET", "POST", "PUT", "DELETE", "PATCH"].includes(method))
    throw Error("Method must be one of GET, POST, PUT, DELETE.");
};
const PluginImportAndValidation = {
  SHARED_PLUGIN_LINK_REGEX: RegExpResult,
  GITHUB_PLUGIN_REGEX: regExp,
  fetchPluginFromGithub,
  parsedVariablesFromSpec,
  validateHTTPAction,
  PLUGIN_VARIABLES_REGEX,
  validatePluginFunction: function (pluginFunction) {
    if (
      pluginFunction.networkAccess !== undefined &&
      typeof pluginFunction.networkAccess != "boolean"
    )
      throw new PluginFunctionValidationError(
        "networkAccess must be a boolean.",
      );
    if (
      pluginFunction.implementationType === "javascript" ||
      pluginFunction.implementationType === "http"
    ) {
      if (!pluginFunction.openaiSpec)
        throw new PluginFunctionValidationError(
          "OpenAI Function Spec is required.",
        );
      if (
        !pluginFunction.openaiSpec.name ||
        !pluginFunction.openaiSpec.name.length
      )
        throw new PluginFunctionValidationError(
          'OpenAI Function Spec must have a "name" property.',
        );
      if (
        !pluginFunction.openaiSpec.description ||
        !pluginFunction.openaiSpec.description.length
      )
        throw new PluginFunctionValidationError(
          'OpenAI Function Spec must have a "description" property.',
        );
    }
    if (
      parsedVariablesFromSpec(pluginFunction.openaiSpec)
        .map((item) => `{${item}}`)
        .some((item) => !item.match(PLUGIN_VARIABLES_REGEX))
    )
      throw new PluginFunctionValidationError(
        "Variable names in the OpenAI Function Spec must consist of only letters and numbers, without spaces or special characters.",
      );
    if (
      pluginFunction.implementationType === "javascript" &&
      !pluginFunction.code
    )
      throw new PluginFunctionValidationError(
        "Code implementation is required.",
      );
    if (
      pluginFunction.implementationType === "javascript" &&
      !pluginFunction.code.includes(pluginFunction.openaiSpec.name)
    )
      throw new PluginFunctionValidationError(
        `Function name: ${pluginFunction.openaiSpec.name} is not defined in your code. Please check your code.`,
      );
    if (pluginFunction.implementationType === "http") {
      try {
        validateHTTPAction(pluginFunction.httpAction);
      } catch (error) {
        console.error("http action validation error:", error);
        throw new PluginFunctionValidationError(
          "Invalid HTTP Action: " + error.message,
        );
      }
    }
    if (
      pluginFunction.implementationType === "mcp" &&
      !pluginFunction.mcpDetails
    )
      throw new PluginFunctionValidationError(
        "MCP server configuration is required.",
      );
  },
  PluginFunctionValidationError,
};
export { PluginImportAndValidation as default };
