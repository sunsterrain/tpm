import * as ReactPackage from "react";
const ReactImport = ReactPackage;
import * as JsCookiePackage from "js-cookie";
const JsCookieImport = {
  f: JsCookiePackage["default"]
};
import { ToolboxSection4 as ToolboxSection4Import } from "../Toolbox.jsx";
let CloudTokenHookApi;
var React = ReactImport,
  JsCookie = JsCookieImport,
  ToolboxSection4 = ToolboxSection4Import;
CloudTokenHookApi = {
  f: () => {
    let [e, r] = (0, React.useState)(null);
    (0, React.useEffect)(() => (i(), window.addEventListener("typingmindcloud_token_changed", i), () => {
      window.removeEventListener("typingmindcloud_token_changed", i);
    }), []);
    let i = () => {
      try {
        let e = JsCookie.f.get("typingmindcloud_token"),
          t = (0, ToolboxSection4.f)(e);
        r(t);
      } catch (error) {
        console.error("cloud token decoded error:", error);
      }
    };
    return {
      cloudTokenPayload: e,
      notifyTokenChanged: () => {
        window.dispatchEvent(new Event("typingmindcloud_token_changed"));
      }
    };
  }
};
export { CloudTokenHookApi };
