function callback11() {
  return "u" > typeof window;
}
export function isMobileDevice() {
  if (callback11())
    return (
      window.matchMedia("(hover: none)").matches ||
      navigator.userAgent.toLowerCase().includes("mobile")
    );
}
export function isDesktopDevice() {
  if (callback11()) return !isMobileDevice();
}
export function runContextualHandler(value) {
  var context, context2;
  let value2 =
      null == (context = value.context)
        ? void 0
        : context.includes("onDesktop"),
    value3 =
      null == (context2 = value.context)
        ? void 0
        : context2.includes("onMobile");
  value2 || value3 || value.handler();
  value2 && isDesktopDevice() && value.handler();
  value3 && isMobileDevice() && value.handler();
}
