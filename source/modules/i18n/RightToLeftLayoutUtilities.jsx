let t = new Set(["ar", "fa", "he", "ur"]);
function r(e) {
  let r = String(e || "").toLowerCase().split(/[-_]/)[0];
  return t.has(r) ? "rtl" : "ltr";
}
function i() {
  return "rtl" === document.documentElement.getAttribute("dir");
}
function RightToLeftLayoutUtilities_O(e) {
  let documentElement = document.documentElement;
  documentElement.setAttribute("lang", e), documentElement.setAttribute("dir", r(e)), document.body.setAttribute("lang", e);
}
function RightToLeftLayoutUtilities_a({
  clientX
}) {
  return i() ? document.documentElement.clientWidth - clientX : clientX;
}
function RightToLeftLayoutUtilities_N(e) {
  return Math.abs(e.scrollLeft);
}
function RightToLeftLayoutUtilities_f(e) {
  return i() ? -e : e;
}
export { RightToLeftLayoutUtilities_O, RightToLeftLayoutUtilities_N, RightToLeftLayoutUtilities_f, i, RightToLeftLayoutUtilities_a, r as b };
