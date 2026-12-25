export function polyfillFindLastIndex() {
  if (!Array.prototype.findLastIndex) {
    Array.prototype.findLastIndex = function (predicate) {
      if (this == null)
        throw TypeError(
          "Array.prototype.findLastIndex called on null or undefined",
        );
      if (typeof predicate != "function")
        throw TypeError("callback must be a function");
      const list = Object(this);
      const listLength = list.length >>> 0;
      for (let index = listLength - 1; index >= 0; index--) {
        if (predicate(list[index], index, list)) return index;
      }
      return -1;
    };
  }
}
