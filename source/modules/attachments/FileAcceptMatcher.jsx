const t = {
    exports: {},
  },
  exports = t.exports;
exports.__esModule = true;
exports.default = function (e, t) {
  if (e && t) {
    var s = Array.isArray(t) ? t : t.split(","),
      a = e.name || "",
      n = (e.type || "").toLowerCase(),
      i = n.replace(/\/.*$/, "");
    return s.some(function (e) {
      var t = e.trim().toLowerCase();
      return "." === t.charAt(0)
        ? a.toLowerCase().endsWith(t)
        : t.endsWith("/*")
          ? i === t.replace(/\/.*$/, "")
          : n === t;
    });
  }
  return true;
};
const FileAcceptMatcher = t.exports;
const FileAcceptMatcherApi = {
  ...t.exports,
  default: FileAcceptMatcher,
};
export { FileAcceptMatcherApi };
