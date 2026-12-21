let PluginVariableInterpolationApi;
let t = /{(\w+)}/,
  r = (e) => {
    let [t, ...r] = e.split("?"),
      o = r.join("?"),
      a = t.split(/(?<![/])[/](?![/])/),
      n = a[0],
      i = a.slice(1).join("/");
    return {
      domain: n,
      path: (i ? "/" + i : "") + (o ? "?" + o : ""),
    };
  },
  o = (e, r = {}, o) => {
    if (!e || "string" != typeof e) return "";
    let a = RegExp(t, "g");
    return e.replace(a, (e, t) => {
      let a = void 0 !== r[t] ? r[t] : e;
      return o?.urlEncoding ? encodeURIComponent(a) : a;
    });
  };
function parseAndReplaceJSON(e, r) {
  let o = RegExp(t, "g");
  return JSON.parse(
    e.replace(o, (e, t) => {
      let o =
        "string" == typeof r[t]
          ? r[t].replace(/[\\"\u0000-\u001F\u2028\u2029]/g, function (e) {
              switch (e) {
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
                    "\\u" + ("0000" + e.charCodeAt(0).toString(16)).slice(-4)
                  );
              }
            })
          : "object" == typeof r[t] || "array" == typeof r[t]
            ? JSON.stringify(r[t])
            : r[t];
      return void 0 !== o ? o : e;
    }),
  );
}
const parseURLAndReplaceVariables = ({ url, variables }) => {
  let { domain, path } = r(url),
    i = o(domain, variables, {
      urlEncoding: false,
    }).trim();
  path &&
    (i += o(path, variables, {
      urlEncoding: true,
    }).trim());
  return i;
};
PluginVariableInterpolationApi = {
  PLUGIN_VARIABLES_REGEX: t,
  parseAndReplaceJSON,
  parseURLAndReplaceVariables,
  replaceWithVariables: o,
  splitBaseURLAndPath: r,
};
export { PluginVariableInterpolationApi };
export {
  o as replaceWithVariables,
  parseURLAndReplaceVariables,
  parseAndReplaceJSON,
};
