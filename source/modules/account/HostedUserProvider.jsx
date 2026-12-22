import { useMountEffect } from "../ui/MountEffectHook.jsx";
import Cookies from "js-cookie";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { decodeJwtOrNull } from "../Toolbox.jsx";
import { clearAllStorageEntries } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
const HostedUserContext = createContext();
const messageLkE00_ = {
  id: "lkE00_" /* Something went wrong. Please try again later. */,
};
function HostedUserProvider({ children }) {
  const serverHostConfig = useServerHostConfig();
  const currentUser = serverHostConfig?.currentUser;
  const [state, setState] = useState(null);
  const [user, setState2] = useState(currentUser);
  const [loading, setFlag] = useState(true);
  const [userMessage, setState3] = useState(null);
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
    setFlag(true);
    setState3("");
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
        setState3(responseData.userMessage || messageLkE00_);
        setFlag(false);
        return;
      }
      if (!response.ok) {
        setState3(messageLkE00_);
        setFlag(false);
        return;
      }
      const responseData = await response.json();
      setState2(responseData);
      return responseData;
    } catch (error) {
      setState3(messageLkE00_);
      console.error(error);
    }
    setFlag(false);
    return null;
  }, [logout]);
  const handleTypingmindcloud_token_changed = useCallback(() => {
    const cloudToken = Cookies.get("typingmindcloud_token");
    try {
      const jwtOrNull = decodeJwtOrNull(cloudToken);
      setState(jwtOrNull);
    } catch (error) {
      console.error("Failed to decode cloud token", error);
    }
  }, []);
  const logoutCloudSyncOnly = useCallback(() => {
    Cookies.remove("typingmindcloud_token");
    setState(null);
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
  const value5 = useMemo(
    () => ({
      user,
      loading,
      loadUser,
      logout,
      setUser: setState2,
      cloudTokenPayload: state,
      loadCloudSyncTokenFromCookie: handleTypingmindcloud_token_changed,
      logoutCloudSyncOnly,
      clearAllLocalData,
    }),
    [
      user,
      loading,
      loadUser,
      logout,
      setState2,
      state,
      handleTypingmindcloud_token_changed,
      logoutCloudSyncOnly,
      clearAllLocalData,
    ],
  );
  return (
    <HostedUserContext.Provider value={value5}>
      {children}
    </HostedUserContext.Provider>
  );
}
const useHostedUser = () => useContext(HostedUserContext);
export { HostedUserProvider, useHostedUser };
