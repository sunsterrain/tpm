const set = new Set(["ar", "fa", "he", "ur"]);
export function getTextDirection(locale) {
  const languageCode = String(locale || "")
    .toLowerCase()
    .split(/[-_]/)[0];
  return set.has(languageCode) ? "rtl" : "ltr";
}

export function isRtlDocument() {
  return document.documentElement.getAttribute("dir") === "rtl";
}

export function applyLocaleToDocument(locale) {
  const documentElement = document.documentElement;
  documentElement.setAttribute("lang", locale);
  documentElement.setAttribute("dir", getTextDirection(locale));
  document.body.setAttribute("lang", locale);
}

export function getDirectionalClientX({ clientX }) {
  return isRtlDocument()
    ? document.documentElement.clientWidth - clientX
    : clientX;
}

export function getAbsoluteScrollLeft(current) {
  return Math.abs(current.scrollLeft);
}

export function RightToLeftLayoutUtilities(props) {
  return isRtlDocument() ? -props : props;
}
