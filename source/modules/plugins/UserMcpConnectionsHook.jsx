import { useCallback, useEffect, useState } from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
const useUserMcpConnections = (initialConnections = []) => {
  const [state, setState] = useState(initialConnections);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const handleEvent = async () => {
      setState((await getAppStorage().get("TM_useUserMCPConnections")) || []);
      setIsLoaded(true);
    };
    handleEvent();
    window.addEventListener("update-user-mcp-connections", handleEvent);
    return () => {
      window.removeEventListener("update-user-mcp-connections", handleEvent);
    };
  }, []);
  return [
    state,
    useCallback(async (connectionsOrUpdater) => {
      const storedUserMCPConnections =
        (await getAppStorage().get("TM_useUserMCPConnections")) || [];
      const nextConnections =
        typeof connectionsOrUpdater == "function"
          ? connectionsOrUpdater(storedUserMCPConnections)
          : connectionsOrUpdater;
      setState(nextConnections);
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
    useCallback(
      async () => (await getAppStorage().get("TM_useUserMCPConnections")) || [],
      [],
    ),
  ];
};
export { useUserMcpConnections };
