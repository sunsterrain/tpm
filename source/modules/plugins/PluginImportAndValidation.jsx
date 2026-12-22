import { PLUGIN_VARIABLES_REGEX } from "./PluginVariableInterpolation.jsx";
class PluginFunctionValidationError extends Error {
  constructor(value2) {
    super(value2);
    this.name = "PluginFunctionValidationError";
  }
}
let text =
    "^https://github.com/([^\\s\\/\\?]+)/([^\\s\\/\\?]+)((/[^\\s\\/\\?]+)*)/?(\\?[^\\s]*)?$",
  regExp = new RegExp(text),
  RegExpResult = RegExp(`https://[^\\s]+/plugins/([^\\s?]+)\\??.*|(${text})`),
  helper = async (text2, value2) => {
    let value3 = regExp.test(text2) ? text2.replace(regExp, "$1/$2") : text2;
    regExp.lastIndex = 0;
    let [, , , text3, , value4] = regExp.exec(text2) || [],
      text4 =
        text3.startsWith("/tree") && !text3.startsWith("/tree/main")
          ? text3.replace("/tree", "")
          : "/main",
      value5 = new URLSearchParams(value4).get("token"),
      callback = async (value6) =>
        value5
          ? fetch(
              `https://api.github.com/repos/${value3}/contents/${value6}?ref=${encodeURIComponent(text4.slice(1))}&time=${Date.now()}`,
              {
                headers: {
                  Authorization: `Bearer ${value5}`,
                },
              },
            ).then(async (result) => {
              let data = await result.json();
              if (!data.download_url) throw Error(`Failed to fetch ${value6}`);
              return data.download_url;
            })
          : `https://raw.githubusercontent.com/${value3}${text4}/${value6}?time=${Date.now()}`,
      [value7, value8, value9] = await Promise.all([
        fetch(await callback("plugin.json")).then(async (result) => {
          try {
            return await result.json();
          } catch (error) {
            console.error("Failed to parse plugin.json from", value3, error);
          }
        }),
        fetch(await callback("README.md")).then(async (result) =>
          result.text(),
        ),
        fetch(await callback("implementation.js"))
          .then((result) => {
            if (result.status === 404)
              return {
                text: () => "",
              };
            if (!result.ok)
              throw Error("Failed to fetch implementation file at " + value3);
            return result;
          })
          .then((result) => result.text())
          .catch(() => ""),
      ]);
    if (!value7.uuid || !value7.title) {
      console.error("Missing UUID");
      throw Error("Invalid plugin");
    }
    value7.pluginFunctions &&
      (value7.pluginFunctions = await Promise.all(
        value7.pluginFunctions.map(async (pluginFunction) => {
          if (
            pluginFunction.implementationType !== "javascript" ||
            !pluginFunction.codeFile
          )
            return pluginFunction;
          let { codeFile, ...value6 } = pluginFunction,
            response = await fetch(await callback(codeFile));
          if (!response.ok)
            throw Error(`Failed to fetch plugin function file: ${codeFile}`);
          return {
            ...value6,
            code: await response.text(),
          };
        }),
      ));
    return {
      ...value7,
      id: value7.openaiSpec?.name || value7.id || value7.uuid,
      overviewMarkdown: value8,
      ...(value7.implementationType
        ? {
            code: value9,
          }
        : {}),
      githubURL: `https://github.com/${value3}${text3}`,
      system: false,
      org: null,
      ...value2,
    };
  },
  callback2 = (object, object2) => {
    let items = [];
    if (object)
      try {
        let value2 = typeof object == "object" ? object : JSON.parse(object);
        items.push(...Object.keys(value2.parameters.properties));
      } catch (error) {}
    if (object2)
      try {
        let items2 = typeof object2 == "object" ? object2 : JSON.parse(object2);
        items.push(...items2.map((item) => item.name));
      } catch (error) {}
    return items;
  },
  callback3 = (value2) => {
    let { url, method } = value2;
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
  fetchPluginFromGithub: helper,
  parsedVariablesFromSpec: callback2,
  validateHTTPAction: callback3,
  PLUGIN_VARIABLES_REGEX: PLUGIN_VARIABLES_REGEX,
  validatePluginFunction: function (value2) {
    if (
      value2.networkAccess !== undefined &&
      typeof value2.networkAccess != "boolean"
    )
      throw new PluginFunctionValidationError(
        "networkAccess must be a boolean.",
      );
    if (
      value2.implementationType === "javascript" ||
      value2.implementationType === "http"
    ) {
      if (!value2.openaiSpec)
        throw new PluginFunctionValidationError(
          "OpenAI Function Spec is required.",
        );
      if (!value2.openaiSpec.name || !value2.openaiSpec.name.length)
        throw new PluginFunctionValidationError(
          'OpenAI Function Spec must have a "name" property.',
        );
      if (
        !value2.openaiSpec.description ||
        !value2.openaiSpec.description.length
      )
        throw new PluginFunctionValidationError(
          'OpenAI Function Spec must have a "description" property.',
        );
    }
    if (
      callback2(value2.openaiSpec)
        .map((item) => `{${item}}`)
        .some((item) => !item.match(PLUGIN_VARIABLES_REGEX))
    )
      throw new PluginFunctionValidationError(
        "Variable names in the OpenAI Function Spec must consist of only letters and numbers, without spaces or special characters.",
      );
    if (value2.implementationType === "javascript" && !value2.code)
      throw new PluginFunctionValidationError(
        "Code implementation is required.",
      );
    if (
      value2.implementationType === "javascript" &&
      !value2.code.includes(value2.openaiSpec.name)
    )
      throw new PluginFunctionValidationError(
        `Function name: ${value2.openaiSpec.name} is not defined in your code. Please check your code.`,
      );
    if (value2.implementationType === "http")
      try {
        callback3(value2.httpAction);
      } catch (error) {
        console.error("http action validation error:", error);
        throw new PluginFunctionValidationError(
          "Invalid HTTP Action: " + error.message,
        );
      }
    if (value2.implementationType === "mcp" && !value2.mcpDetails)
      throw new PluginFunctionValidationError(
        "MCP server configuration is required.",
      );
  },
  PluginFunctionValidationError: PluginFunctionValidationError,
};
export { PluginImportAndValidation as default };
