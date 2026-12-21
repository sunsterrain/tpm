let t = new Set(["ar", "fa", "he", "ur"]);
function getTextDirection(e) {
  let r = String(e || "")
    .toLowerCase()
    .split(/[-_]/)[0];
  return t.has(r) ? "rtl" : "ltr";
}
function isRtlDocument() {
  return "rtl" === document.documentElement.getAttribute("dir");
}
function applyLocaleToDocument(e) {
  let documentElement = document.documentElement;
  documentElement.setAttribute("lang", e);
  documentElement.setAttribute("dir", getTextDirection(e));
  document.body.setAttribute("lang", e);
}
function getDirectionalClientX({ clientX }) {
  return isRtlDocument()
    ? document.documentElement.clientWidth - clientX
    : clientX;
}
function getAbsoluteScrollLeft(e) {
  return Math.abs(e.scrollLeft);
}
function RightToLeftLayoutUtilities(e) {
  return isRtlDocument() ? -e : e;
}
export {
  applyLocaleToDocument,
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
  isRtlDocument,
  getDirectionalClientX,
  getTextDirection,
};
