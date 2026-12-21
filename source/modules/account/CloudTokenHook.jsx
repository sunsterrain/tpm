import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import { ToolboxSection4 as ToolboxSection4Import } from "../Toolbox.jsx";
var ToolboxSection4 = ToolboxSection4Import;
const CloudTokenHook = () => {
  let [e, r] = React.useState(null);
  React.useEffect(() => {
    i();
    window.addEventListener("typingmindcloud_token_changed", i);
    return () => {
      window.removeEventListener("typingmindcloud_token_changed", i);
    };
  }, []);
  let i = () => {
    try {
      let e = JsCookieJsCookie.get("typingmindcloud_token"),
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
    },
  };
};
export { CloudTokenHook };
