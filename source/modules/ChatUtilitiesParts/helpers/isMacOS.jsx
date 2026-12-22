export function isMacOS() {
  return window.navigator.userAgentData
    ? window.navigator.userAgentData.platform === "macOS"
    : window.navigator.userAgent.includes("Mac OS X");
}
