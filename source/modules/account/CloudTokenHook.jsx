import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { decodeJwtOrNull } from "../Toolbox.jsx";
const useCloudToken = () => {
  const [cloudTokenPayload, setCloudTokenPayload] = useState(null);
  useEffect(() => {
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
  const handleTypingmindcloud_token_changed = () => {
    try {
      const cloudToken = Cookies.get("typingmindcloud_token");
      const jwtOrNull = decodeJwtOrNull(cloudToken);
      setCloudTokenPayload(jwtOrNull);
    } catch (error) {
      console.error("cloud token decoded error:", error);
    }
  };
  return {
    cloudTokenPayload,
    notifyTokenChanged: () => {
      window.dispatchEvent(new Event("typingmindcloud_token_changed"));
    },
  };
};
export { useCloudToken };
