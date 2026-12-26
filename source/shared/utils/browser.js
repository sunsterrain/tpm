import * as UaParserJs from "ua-parser-js";

export function isTouchDevice() {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0
  );
}

export const isInIframe = () => {
  try {
    return window.self !== window.top;
  } catch (error) {
    return true;
  }
};

export function isMacOS() {
  return window.navigator.userAgentData
    ? window.navigator.userAgentData.platform === "macOS"
    : window.navigator.userAgent.includes("Mac OS X");
}

export const isSafariBrowser = () => {
  const name =
    new UaParserJs.default(navigator.userAgent).getBrowser().name || "";
  return /Safari/i.test(name);
};

export const isWideViewport = () => window.innerWidth > 768;
export const getDeviceInstanceName = () => {
  if (window.navigator.userAgent.includes("TypingMindMac"))
    return window.navigator.userAgent;
  const userAgentParser = new UaParserJs.default(window.navigator.userAgent);
  return [
    userAgentParser.getOS()?.name,
    userAgentParser.getOS()?.version,
    userAgentParser.getBrowser()?.name,
    userAgentParser.getBrowser()?.version,
    userAgentParser.getDevice()?.model,
  ]
    .map((item) => (item || "").trim())
    .filter(Boolean)
    .join(" ");
};

export function polyfillFindLastIndex() {
  if (!Array.prototype.findLastIndex) {
    Array.prototype.findLastIndex = function (predicate) {
      if (this == null)
        throw TypeError(
          "Array.prototype.findLastIndex called on null or undefined",
        );
      if (typeof predicate != "function")
        throw TypeError("callback must be a function");
      const source = Object(this);
      const listLength = source.length >>> 0;
      for (let index = listLength - 1; index >= 0; index--) {
        if (predicate(source[index], index, source)) return index;
      }
      return -1;
    };
  }
}

export const IS_TYPINGMIND_MAC_APP =
  typeof navigator === "undefined" ||
  (navigator.userAgent || navigator.vendor || window.opera || "").includes(
    "TypingMindMac",
  );
