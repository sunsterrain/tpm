import { useSession } from "../../Session.jsx";
import { SyncIcon } from "../../icons/ReactIconsPair.jsx";
export function SyncStatusIndicator() {
  let { syncStatus } = useSession();
  return syncStatus === "scheduled" ? (
    <div className="w-2 h-2 rounded-full bg-orange-500" />
  ) : syncStatus === "started" ? (
    <div className="bg-green-600 w-3 h-3 rounded-full flex items-center justify-center">
      <div className="animate-spin ">
        <SyncIcon className=" text-white scale-x-[-1] " />
      </div>
    </div>
  ) : syncStatus === "error" ? (
    <div className="w-2 h-2 rounded-full bg-red-500">
      {" "}
      <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
    </div>
  ) : null;
}
