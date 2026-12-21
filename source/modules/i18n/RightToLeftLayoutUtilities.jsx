let RightToLeftLayoutUtilitiesApi;
let t = new Set(["ar", "fa", "he", "ur"]);
function r(e) {
  let r = String(e || "").toLowerCase().split(/[-_]/)[0];
  return t.has(r) ? "rtl" : "ltr";
}
function i() {
  return "rtl" === document.documentElement.getAttribute("dir");
}
RightToLeftLayoutUtilitiesApi = {
  O: function (e) {
    let documentElement = document.documentElement;
    documentElement.setAttribute("lang", e), documentElement.setAttribute("dir", r(e)), document.body.setAttribute("lang", e);
  },
  a: function ({
    clientX
  }) {
    return i() ? document.documentElement.clientWidth - clientX : clientX;
  },
  N: function (e) {
    return Math.abs(e.scrollLeft);
  },
  b: r,
  i,
  f: function (e) {
    return i() ? -e : e;
  }
};
export { RightToLeftLayoutUtilitiesApi };
