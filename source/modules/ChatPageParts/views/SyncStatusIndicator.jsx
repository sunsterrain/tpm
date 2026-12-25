import { useSession } from "../../Session.jsx";
import { SyncIcon } from "../../icons/ReactIconsPair.jsx";

import { PingingDot } from "../../components/layout/PingingDot.jsx";
import { SyncedDot } from "./SyncStatusIndicatorElements.jsx";
export function SyncStatusIndicator() {
  const { syncStatus } = useSession();
  if (syncStatus === "scheduled") {
    return <div className="w-2 h-2 rounded-full bg-orange-500" />;
  }
  if (syncStatus === "started") {
    return (
      <SyncedDot>
        <div className="animate-spin ">
          <SyncIcon className=" text-white scale-x-[-1] " />
        </div>
      </SyncedDot>
    );
  }
  if (syncStatus === "error") {
    return (
      <div className="w-2 h-2 rounded-full bg-red-500">
        {" "}
        <PingingDot />
      </div>
    );
  }
  return null;
}
