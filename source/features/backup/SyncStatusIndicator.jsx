import { useSession } from "../../services/sync/Session.js";
import { SyncIcon } from "../../shared/icons/ReactIconsPair.js";
import { PingingDot } from "../../shared/ui/layout/PingingDot.jsx";
import { SyncedDot } from "./SyncedDot.jsx";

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
