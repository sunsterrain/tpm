import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import Cookies from "js-cookie";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { decodeJwtOrNull } from "../plugins/toolboxHelpers.js";
import { clearAllStorageEntries } from "../../services/storage/legacyStorage.js";
import { useServerHostConfig } from "../../application/ServerHostConfigContext.jsx";
import { tryAgainLaterMessage } from "../../shared/constants/errorMessages.js";

const HostedUserContext = createContext();
export function HostedUserProvider({ children }) {
  const serverHostConfig = useServerHostConfig();
  const currentUser = serverHostConfig?.currentUser;
  const [cloudTokenPayload, setCloudTokenPayload] = useState(null);
  const [user, setUser] = useState(currentUser);
  const [loading, setLoading] = useState(true);
  const [userMessage, setUserMessage] = useState(null);
  const clearAllLocalData = useCallback(async () => {
    window.localStorage.clear();
    await clearAllStorageEntries();
  }, []);
  const logout = useCallback(async () => {
    try {
      await fetch("/api/hosted-users/logout", {
        method: "POST",
      });
    } catch {}
    Cookies.remove("org_token");
    Cookies.remove("typingmindcloud_token");
    await clearAllLocalData();
    window.location.reload();
  }, [clearAllLocalData]);
  const loadUser = useCallback(async () => {
    setLoading(true);
    setUserMessage("");
    try {
      const response = await fetch("/api/hosted-users/users/self", {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.status === 403) {
        await logout();
        return;
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        setUserMessage(responseData.userMessage || tryAgainLaterMessage);
        setLoading(false);
        return;
      }
      if (!response.ok) {
        setUserMessage(tryAgainLaterMessage);
        setLoading(false);
        return;
      }
      const responseData = await response.json();
      setUser(responseData);
      return responseData;
    } catch (error) {
      setUserMessage(tryAgainLaterMessage);
      console.error(error);
    }
    setLoading(false);
    return null;
  }, [logout]);
  const handleTypingmindcloud_token_changed = useCallback(() => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    try {
      const jwtOrNull = decodeJwtOrNull(cloudToken);
      setCloudTokenPayload(jwtOrNull);
    } catch (error) {
      console.error("Failed to decode cloud token", error);
    }
  }, []);
  const logoutCloudSyncOnly = useCallback(() => {
    Cookies.remove("typingmindcloud_token");
    setCloudTokenPayload(null);
  }, []);
  useMountEffect(() => {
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
  });
  const contextValue = useMemo(
    () => ({
      user,
      loading,
      loadUser,
      logout,
      setUser,
      cloudTokenPayload,
      loadCloudSyncTokenFromCookie: handleTypingmindcloud_token_changed,
      logoutCloudSyncOnly,
      clearAllLocalData,
    }),
    [
      user,
      loading,
      loadUser,
      logout,
      setUser,
      cloudTokenPayload,
      handleTypingmindcloud_token_changed,
      logoutCloudSyncOnly,
      clearAllLocalData,
    ],
  );
  return (
    <HostedUserContext.Provider value={contextValue}>
      {children}
    </HostedUserContext.Provider>
  );
}

export const useHostedUser = () => useContext(HostedUserContext);
