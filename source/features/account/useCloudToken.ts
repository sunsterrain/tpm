import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { decodeJwtOrNull } from "../plugins/toolboxHelpers.ts";

export const useCloudToken = () => {
  const [cloudTokenPayload, setCloudTokenPayload] = useState<any>(null);
  useEffect(() => {
    loadCloudTokenFromCookie();
    window.addEventListener("typingmindcloud_token_changed", loadCloudTokenFromCookie);
    return () => {
      window.removeEventListener("typingmindcloud_token_changed", loadCloudTokenFromCookie);
    };
  }, []);
  const loadCloudTokenFromCookie = () => {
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
