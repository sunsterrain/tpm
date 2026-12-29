const set = new Set(["ar", "fa", "he", "ur"]);
export function getTextDirection(locale: string) {
  const languageCode = String(locale || "")
    .toLowerCase()
    .split(/[-_]/)[0];
  return set.has(languageCode) ? "rtl" : "ltr";
}

export function isRtlDocument() {
  return document.documentElement.getAttribute("dir") === "rtl";
}

export function applyLocaleToDocument(locale: string) {
  const documentElement = document.documentElement;
  documentElement.setAttribute("lang", locale);
  documentElement.setAttribute("dir", getTextDirection(locale));
  document.body.setAttribute("lang", locale);
}

export function getDirectionalClientX({ clientX }: { clientX: number }) {
  return isRtlDocument() ? document.documentElement.clientWidth - clientX : clientX;
}

export function getAbsoluteScrollLeft(current: HTMLElement) {
  return Math.abs(current.scrollLeft);
}

export function RightToLeftLayoutUtilities(props: number) {
  return isRtlDocument() ? -props : props;
}
