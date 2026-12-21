import * as UaParserJs from "ua-parser-js";
export let isSafariBrowser = () => {
  let name =
    new UaParserJs.default(navigator.userAgent).getBrowser().name || "";
  return /Safari/i.test(name);
};
