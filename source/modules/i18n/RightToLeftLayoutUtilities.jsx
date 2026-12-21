let set = new Set(["ar", "fa", "he", "ur"]);
function getTextDirection(value) {
  let value2 = String(value || "")
    .toLowerCase()
    .split(/[-_]/)[0];
  return set.has(value2) ? "rtl" : "ltr";
}
function isRtlDocument() {
  return "rtl" === document.documentElement.getAttribute("dir");
}
function applyLocaleToDocument(value) {
  let documentElement = document.documentElement;
  documentElement.setAttribute("lang", value);
  documentElement.setAttribute("dir", getTextDirection(value));
  document.body.setAttribute("lang", value);
}
function getDirectionalClientX({ clientX }) {
  return isRtlDocument()
    ? document.documentElement.clientWidth - clientX
    : clientX;
}
function getAbsoluteScrollLeft(value) {
  return Math.abs(value.scrollLeft);
}
function RightToLeftLayoutUtilities(props) {
  return isRtlDocument() ? -props : props;
}
export {
  applyLocaleToDocument,
  getAbsoluteScrollLeft,
  RightToLeftLayoutUtilities,
  isRtlDocument,
  getDirectionalClientX,
  getTextDirection,
};
