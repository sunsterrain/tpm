import { useSession } from "../../Session.jsx";
import { SyncIcon } from "../../icons/ReactIconsPair.jsx";
export function SyncStatusIndicator() {
  const { syncStatus } = useSession();
  if (syncStatus === "scheduled") {
    return <div className="w-2 h-2 rounded-full bg-orange-500" />;
  }
  if (syncStatus === "started") {
    return (
      <div className="bg-green-600 w-3 h-3 rounded-full flex items-center justify-center">
        <div className="animate-spin ">
          <SyncIcon className=" text-white scale-x-[-1] " />
        </div>
      </div>
    );
  }
  if (syncStatus === "error") {
    return (
      <div className="w-2 h-2 rounded-full bg-red-500">
        {" "}
        <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
      </div>
    );
  }
  return null;
}
