import { useCallback, useEffect, useState } from "react";
import "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
const useUserMcpConnections = (value = []) => {
  const [state, setState] = useState(value);
  const [flag, setFlag] = useState(false);
  useEffect(() => {
    const handleEvent = async () => {
      setState((await getAppStorage().get("TM_useUserMCPConnections")) || []);
      setFlag(true);
    };
    handleEvent();
    window.addEventListener("update-user-mcp-connections", handleEvent);
    return () => {
      window.removeEventListener("update-user-mcp-connections", handleEvent);
    };
  }, []);
  return [
    state,
    useCallback(async (callback) => {
      const useUserMCPConnections =
        (await getAppStorage().get("TM_useUserMCPConnections")) || [];
      const state2 =
        typeof callback == "function"
          ? callback(useUserMCPConnections)
          : callback;
      setState(state2);
      await getAppStorage().set("TM_useUserMCPConnections", state2);
      window.dispatchEvent(new Event("update-user-mcp-connections"));
      window.dispatchEvent(
        new CustomEvent("async-storage-updated", {
          detail: {
            name: "TM_useUserMCPConnections",
          },
        }),
      );
    }, []),
    flag,
    useCallback(
      async () => (await getAppStorage().get("TM_useUserMCPConnections")) || [],
      [],
    ),
  ];
};
export { useUserMcpConnections };
