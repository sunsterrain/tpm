import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import Cookies from "js-cookie";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import { decodeJwtOrNull } from "../plugins/toolboxHelpers.ts";
import { clearAllStorageEntries } from "../../services/storage/legacyStorage.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { tryAgainLaterMessage } from "../../shared/constants/errorMessages.ts";

interface HostedUserContextValue {
  user: Record<string, any> | null | undefined;
  loading: boolean;
  loadUser: () => Promise<any>;
  logout: () => Promise<void>;
  setUser: Dispatch<SetStateAction<any>>;
  cloudTokenPayload: Record<string, any> | null;
  loadCloudSyncTokenFromCookie: () => void;
  logoutCloudSyncOnly: () => void;
  clearAllLocalData: () => Promise<void>;
}

const HostedUserContext = createContext<HostedUserContextValue>();
export function HostedUserProvider({ children }: { children: ReactNode }) {
  const serverHostConfig = useServerHostConfig();
  const currentUser = serverHostConfig?.currentUser;
  const [cloudTokenPayload, setCloudTokenPayload] = useState<any>(null);
  const [user, setUser] = useState(currentUser);
  const [loading, setLoading] = useState(true);
  const [userMessage, setUserMessage] = useState<string | typeof tryAgainLaterMessage | null>(null);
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
  const loadCloudTokenFromCookie = useCallback(() => {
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
    loadCloudTokenFromCookie();
    window.addEventListener("typingmindcloud_token_changed", loadCloudTokenFromCookie);
    return () => {
      window.removeEventListener("typingmindcloud_token_changed", loadCloudTokenFromCookie);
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
      loadCloudSyncTokenFromCookie: loadCloudTokenFromCookie,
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
      loadCloudTokenFromCookie,
      logoutCloudSyncOnly,
      clearAllLocalData,
    ],
  );
  return <HostedUserContext.Provider value={contextValue}>{children}</HostedUserContext.Provider>;
}

export const useHostedUser = () => useContext(HostedUserContext) as HostedUserContextValue;
