import * as React from "react";
import { LocalStateApi as LocalStateApiImport } from "../LocalState.jsx";
import { Storage_T } from "../Storage.jsx";
LocalStateApiImport;
const UserCharactersHook_f = (e = []) => {
  let [r, a] = React.useState(e);
  return React.useEffect(() => {
    let e = async () => {
      a((await Storage_T().get("TM_useUserCharacters")) || []);
    };
    return e(), window.addEventListener("update-user-characters", e), () => {
      window.removeEventListener("update-user-characters", e);
    };
  }, []), [r, React.useCallback(async e => {
    let t = (await Storage_T().get("TM_useUserCharacters")) || [],
      r = "function" == typeof e ? e(t) : e;
    a(r), await Storage_T().set("TM_useUserCharacters", r);
    {
      let e = new Event("update-user-characters");
      window.dispatchEvent(e);
    }
  }, [])];
};
export { UserCharactersHook_f };
