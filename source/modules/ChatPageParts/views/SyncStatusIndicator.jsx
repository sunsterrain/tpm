import { useSession } from "../../Session.jsx";
import { SyncIcon } from "../../icons/ReactIconsPair.jsx";
export function SyncStatusIndicator() {
  let { syncStatus } = useSession();
  return "scheduled" === syncStatus ? (
    <div className="w-2 h-2 rounded-full bg-orange-500" />
  ) : "started" === syncStatus ? (
    <div className="bg-green-600 w-3 h-3 rounded-full flex items-center justify-center">
      <div className="animate-spin ">
        <SyncIcon className=" text-white scale-x-[-1] " />
      </div>
    </div>
  ) : "error" === syncStatus ? (
    <div className="w-2 h-2 rounded-full bg-red-500">
      {" "}
      <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
    </div>
  ) : null;
}
