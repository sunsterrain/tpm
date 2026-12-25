import * as UaParserJs from "ua-parser-js";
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
