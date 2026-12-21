export function polyfillFindLastIndex() {
  Array.prototype.findLastIndex ||
    (Array.prototype.findLastIndex = function (callback) {
      if (this == null)
        throw TypeError(
          "Array.prototype.findLastIndex called on null or undefined",
        );
      if ("function" != typeof callback)
        throw TypeError("callback must be a function");
      let list = Object(this),
        value2 = list.length >>> 0;
      for (let index = value2 - 1; index >= 0; index--)
        if (callback(list[index], index, list)) return index;
      return -1;
    });
}
