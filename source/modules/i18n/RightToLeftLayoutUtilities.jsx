const set = new Set(["ar", "fa", "he", "ur"]);
function getTextDirection(locale) {
  const value2 = String(locale || "")
    .toLowerCase()
    .split(/[-_]/)[0];
  return set.has(value2) ? "rtl" : "ltr";
}
function isRtlDocument() {
  return document.documentElement.getAttribute("dir") === "rtl";
}
function applyLocaleToDocument(locale) {
  const documentElement = document.documentElement;
  documentElement.setAttribute("lang", locale);
  documentElement.setAttribute("dir", getTextDirection(locale));
  document.body.setAttribute("lang", locale);
}
function getDirectionalClientX({ clientX }) {
  return isRtlDocument()
    ? document.documentElement.clientWidth - clientX
    : clientX;
}
function getAbsoluteScrollLeft(current) {
  return Math.abs(current.scrollLeft);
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
