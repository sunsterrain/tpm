import { useCallback, useEffect, useState } from "react";
import { getAppStorage } from "../../services/storage/Storage.ts";

export const useUserMcpConnections = (
  initialConnections: any[] = [],
): [
  connections: any[],
  setConnections: (connectionsOrUpdater: any) => Promise<void>,
  isLoaded: boolean,
  getLatestConnections: () => Promise<any>,
] => {
  const [userConnections, setUserConnections] = useState(initialConnections);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const reloadConnections = async () => {
      setUserConnections((await getAppStorage().get("TM_useUserMCPConnections")) || []);
      setIsLoaded(true);
    };
    reloadConnections();
    window.addEventListener("update-user-mcp-connections", reloadConnections);
    return () => {
      window.removeEventListener("update-user-mcp-connections", reloadConnections);
    };
  }, []);
  return [
    userConnections,
    useCallback(async (connectionsOrUpdater: (storedUserMCPConnections: any) => any) => {
      const storedUserMCPConnections =
        (await getAppStorage().get("TM_useUserMCPConnections")) || [];
      const nextConnections =
        typeof connectionsOrUpdater == "function"
          ? connectionsOrUpdater(storedUserMCPConnections)
          : connectionsOrUpdater;
      setUserConnections(nextConnections);
      await getAppStorage().set("TM_useUserMCPConnections", nextConnections);
      window.dispatchEvent(new Event("update-user-mcp-connections"));
      window.dispatchEvent(
        new CustomEvent("async-storage-updated", {
          detail: {
            name: "TM_useUserMCPConnections",
          },
        }),
      );
    }, []),
    isLoaded,
    useCallback(async () => (await getAppStorage().get("TM_useUserMCPConnections")) || [], []),
  ] as const;
};
