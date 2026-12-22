import * as UaParserJs from "ua-parser-js";
export const getDeviceInstanceName = () => {
  if (window.navigator.userAgent.includes("TypingMindMac"))
    return window.navigator.userAgent;
  const value2 = new UaParserJs.default(window.navigator.userAgent);
  return [
    value2.getOS()?.name,
    value2.getOS()?.version,
    value2.getBrowser()?.name,
    value2.getBrowser()?.version,
    value2.getDevice()?.model,
  ]
    .map((item) => (item || "").trim())
    .filter(Boolean)
    .join(" ");
};
