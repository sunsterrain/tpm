export function polyfillFindLastIndex() {
  if (!Array.prototype.findLastIndex) {
    Array.prototype.findLastIndex = function (callback) {
      if (this == null)
        throw TypeError(
          "Array.prototype.findLastIndex called on null or undefined",
        );
      if (typeof callback != "function")
        throw TypeError("callback must be a function");
      const list = Object(this);
      const value2 = list.length >>> 0;
      for (let index = value2 - 1; index >= 0; index--) {
        if (callback(list[index], index, list)) return index;
      }
      return -1;
    };
  }
}
