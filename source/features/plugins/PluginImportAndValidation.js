import { PLUGIN_VARIABLES_REGEX } from "./PluginVariableInterpolation.js";

class PluginFunctionValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "PluginFunctionValidationError";
  }
}

const GITHUB_REPOSITORY_PATTERN =
  "^https://github.com/([^\\s\\/\\?]+)/([^\\s\\/\\?]+)((/[^\\s\\/\\?]+)*)/?(\\?[^\\s]*)?$";

const regExp = new RegExp(GITHUB_REPOSITORY_PATTERN);
const pattern = RegExp(
  `https://[^\\s]+/plugins/([^\\s?]+)\\??.*|(${GITHUB_REPOSITORY_PATTERN})`,
);

const fetchPluginFromGithub = async (githubURL, pluginOverrides) => {
  const repositoryPath = regExp.test(githubURL)
    ? githubURL.replace(regExp, "$1/$2")
    : githubURL;
  regExp.lastIndex = 0;
  const [, , , branchPath, , queryString] = regExp.exec(githubURL) || [];
  const resolvedBranchPath =
    branchPath.startsWith("/tree") && !branchPath.startsWith("/tree/main")
      ? branchPath.replace("/tree", "")
      : "/main";
  const token = new URLSearchParams(queryString).get("token");
  const getResponse = async (codeFile) =>
    token
      ? fetch(
          `https://api.github.com/repos/${repositoryPath}/contents/${codeFile}?ref=${encodeURIComponent(resolvedBranchPath.slice(1))}&time=${Date.now()}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        ).then(async (response) => {
          const json = await response.json();
          if (!json.download_url) throw Error(`Failed to fetch ${codeFile}`);
          return json.download_url;
        })
      : `https://raw.githubusercontent.com/${repositoryPath}${resolvedBranchPath}/${codeFile}?time=${Date.now()}`;
  const [pluginFunction, overviewMarkdown, code] = await Promise.all([
    fetch(await getResponse("plugin.json")).then(async (response) => {
      try {
        return await response.json();
      } catch (error) {
        console.error(
          "Failed to parse plugin.json from",
          repositoryPath,
          error,
        );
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
          throw Error(
            "Failed to fetch implementation file at " + repositoryPath,
          );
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
    githubURL: `https://github.com/${repositoryPath}${branchPath}`,
    system: false,
    org: null,
    ...pluginOverrides,
  };
};

const parsedVariablesFromSpec = (openaiSpec, json) => {
  const items = [];
  if (openaiSpec) {
    try {
      const parsedSpec =
        typeof openaiSpec == "object" ? openaiSpec : JSON.parse(openaiSpec);
      items.push(...Object.keys(parsedSpec.parameters.properties));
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
  SHARED_PLUGIN_LINK_REGEX: pattern,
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

export default PluginImportAndValidation;
