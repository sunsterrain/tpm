import * as UaParserJs from "ua-parser-js";
export const isSafariBrowser = () => {
  const name =
    new UaParserJs.default(navigator.userAgent).getBrowser().name || "";
  return /Safari/i.test(name);
};
