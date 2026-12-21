const options = {
    exports: {},
  },
  exports = options.exports;
exports.__esModule = true;
exports.default = function (value, value2) {
  if (value && value2) {
    var items = Array.isArray(value2) ? value2 : value2.split(","),
      name = value.name || "",
      lowerCased = (value.type || "").toLowerCase(),
      replaced = lowerCased.replace(/\/.*$/, "");
    return items.some(function (item) {
      var lowerCased2 = item.trim().toLowerCase();
      return "." === lowerCased2.charAt(0)
        ? name.toLowerCase().endsWith(lowerCased2)
        : lowerCased2.endsWith("/*")
          ? replaced === lowerCased2.replace(/\/.*$/, "")
          : lowerCased === lowerCased2;
    });
  }
  return true;
};
const FileAcceptMatcher = options.exports;
const FileAcceptMatcherApi = {
  ...options.exports,
  default: FileAcceptMatcher,
};
export { FileAcceptMatcherApi };
