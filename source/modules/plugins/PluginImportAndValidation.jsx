import { PluginVariableInterpolationApi as PluginVariableInterpolationApiImport } from "./PluginVariableInterpolation.jsx";
const t = {
    exports: {},
  },
  exports = t.exports;
let { PLUGIN_VARIABLES_REGEX } =
  PluginVariableInterpolationApiImport.default ??
  PluginVariableInterpolationApiImport;
class r extends Error {
  constructor(e) {
    super(e);
    this.name = "PluginFunctionValidationError";
  }
}
let n =
    "^https://github.com/([^\\s\\/\\?]+)/([^\\s\\/\\?]+)((/[^\\s\\/\\?]+)*)/?(\\?[^\\s]*)?$",
  i = new RegExp(n),
  l = RegExp(`https://[^\\s]+/plugins/([^\\s?]+)\\??.*|(${n})`),
  o = async (e, t) => {
    let s = i.test(e) ? e.replace(i, "$1/$2") : e;
    i.lastIndex = 0;
    let [, , , a, , r] = i.exec(e) || [],
      n =
        a.startsWith("/tree") && !a.startsWith("/tree/main")
          ? a.replace("/tree", "")
          : "/main",
      l = new URLSearchParams(r).get("token"),
      o = async (e) =>
        l
          ? fetch(
              `https://api.github.com/repos/${s}/contents/${e}?ref=${encodeURIComponent(n.slice(1))}&time=${Date.now()}`,
              {
                headers: {
                  Authorization: `Bearer ${l}`,
                },
              },
            ).then(async (t) => {
              let s = await t.json();
              if (!s.download_url) throw Error(`Failed to fetch ${e}`);
              return s.download_url;
            })
          : `https://raw.githubusercontent.com/${s}${n}/${e}?time=${Date.now()}`,
      [d, c, u] = await Promise.all([
        fetch(await o("plugin.json")).then(async (e) => {
          try {
            return await e.json();
          } catch (error) {
            console.error("Failed to parse plugin.json from", s, error);
          }
        }),
        fetch(await o("README.md")).then(async (e) => e.text()),
        fetch(await o("implementation.js"))
          .then((e) => {
            if (404 === e.status)
              return {
                text: () => "",
              };
            if (!e.ok)
              throw Error("Failed to fetch implementation file at " + s);
            return e;
          })
          .then((e) => e.text())
          .catch(() => ""),
      ]);
    if (!d.uuid || !d.title) {
      console.error("Missing UUID");
      throw Error("Invalid plugin");
    }
    d.pluginFunctions &&
      (d.pluginFunctions = await Promise.all(
        d.pluginFunctions.map(async (e) => {
          if ("javascript" !== e.implementationType || !e.codeFile) return e;
          let { codeFile, ...s } = e,
            a = await fetch(await o(codeFile));
          if (!a.ok)
            throw Error(`Failed to fetch plugin function file: ${codeFile}`);
          return {
            ...s,
            code: await a.text(),
          };
        }),
      ));
    return {
      ...d,
      id: d.openaiSpec?.name || d.id || d.uuid,
      overviewMarkdown: c,
      ...(d.implementationType
        ? {
            code: u,
          }
        : {}),
      githubURL: `https://github.com/${s}${a}`,
      system: false,
      org: null,
      ...t,
    };
  },
  d = (e, t) => {
    let s = [];
    if (e)
      try {
        let t = "object" == typeof e ? e : JSON.parse(e);
        s.push(...Object.keys(t.parameters.properties));
      } catch (error) {}
    if (t)
      try {
        let e = "object" == typeof t ? t : JSON.parse(t);
        s.push(...e.map((e) => e.name));
      } catch (error) {}
    return s;
  },
  c = (e) => {
    let { url, method } = e;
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
t.exports = {
  SHARED_PLUGIN_LINK_REGEX: l,
  GITHUB_PLUGIN_REGEX: i,
  fetchPluginFromGithub: o,
  parsedVariablesFromSpec: d,
  validateHTTPAction: c,
  PLUGIN_VARIABLES_REGEX,
  validatePluginFunction: function (e) {
    if (void 0 !== e.networkAccess && "boolean" != typeof e.networkAccess)
      throw new r("networkAccess must be a boolean.");
    if (
      "javascript" === e.implementationType ||
      "http" === e.implementationType
    ) {
      if (!e.openaiSpec) throw new r("OpenAI Function Spec is required.");
      if (!e.openaiSpec.name || !e.openaiSpec.name.length)
        throw new r('OpenAI Function Spec must have a "name" property.');
      if (!e.openaiSpec.description || !e.openaiSpec.description.length)
        throw new r('OpenAI Function Spec must have a "description" property.');
    }
    if (
      d(e.openaiSpec)
        .map((e) => `{${e}}`)
        .some((e) => !e.match(PLUGIN_VARIABLES_REGEX))
    )
      throw new r(
        "Variable names in the OpenAI Function Spec must consist of only letters and numbers, without spaces or special characters.",
      );
    if ("javascript" === e.implementationType && !e.code)
      throw new r("Code implementation is required.");
    if (
      "javascript" === e.implementationType &&
      !e.code.includes(e.openaiSpec.name)
    )
      throw new r(
        `Function name: ${e.openaiSpec.name} is not defined in your code. Please check your code.`,
      );
    if ("http" === e.implementationType)
      try {
        c(e.httpAction);
      } catch (error) {
        console.error("http action validation error:", error);
        throw new r("Invalid HTTP Action: " + error.message);
      }
    if ("mcp" === e.implementationType && !e.mcpDetails)
      throw new r("MCP server configuration is required.");
  },
  PluginFunctionValidationError: r,
};
const PluginImportAndValidation = t.exports;
export { PluginImportAndValidation as default };
