import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { getAppStorage } from "../Storage.jsx";
LocalStateApiImport;
const UserCharactersHook = (e = []) => {
  let [r, a] = React.useState(e);
  React.useEffect(() => {
    let e = async () => {
      a((await getAppStorage().get("TM_useUserCharacters")) || []);
    };
    e();
    window.addEventListener("update-user-characters", e);
    return () => {
      window.removeEventListener("update-user-characters", e);
    };
  }, []);
  return [
    r,
    React.useCallback(async (e) => {
      let t = (await getAppStorage().get("TM_useUserCharacters")) || [],
        r = "function" == typeof e ? e(t) : e;
      a(r);
      await getAppStorage().set("TM_useUserCharacters", r);
      {
        let e = new Event("update-user-characters");
        window.dispatchEvent(e);
      }
    }, []),
  ];
};
export { UserCharactersHook };
