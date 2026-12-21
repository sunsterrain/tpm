export function isMacOS() {
  return window.navigator.userAgentData
    ? "macOS" === window.navigator.userAgentData.platform
    : window.navigator.userAgent.includes("Mac OS X");
}
