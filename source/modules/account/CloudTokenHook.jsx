import * as React from "react";
import JsCookieJsCookie from "js-cookie";
import { decodeJwtOrNull } from "../Toolbox.jsx";
const useCloudToken = () => {
  let [state, setState] = React.useState(null);
  React.useEffect(() => {
    handleTypingmindcloud_token_changed();
    window.addEventListener(
      "typingmindcloud_token_changed",
      handleTypingmindcloud_token_changed,
    );
    return () => {
      window.removeEventListener(
        "typingmindcloud_token_changed",
        handleTypingmindcloud_token_changed,
      );
    };
  }, []);
  let handleTypingmindcloud_token_changed = () => {
    try {
      let value = JsCookieJsCookie.get("typingmindcloud_token"),
        state2 = decodeJwtOrNull(value);
      setState(state2);
    } catch (error) {
      console.error("cloud token decoded error:", error);
    }
  };
  return {
    cloudTokenPayload: state,
    notifyTokenChanged: () => {
      window.dispatchEvent(new Event("typingmindcloud_token_changed"));
    },
  };
};
export { useCloudToken };
