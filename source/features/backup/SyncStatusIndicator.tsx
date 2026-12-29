import { useSession } from "../../services/sync/Session.ts";
import { SyncIcon } from "../../shared/icons/libraryIcons.ts";
import { PingingDot } from "../../shared/ui/layout/PingingDot.tsx";

export function SyncStatusIndicator() {
  const { syncStatus } = useSession();
  if (syncStatus === "scheduled") {
    return <div className="h-2 w-2 rounded-full bg-orange-500" />;
  }
  if (syncStatus === "started") {
    return (
      <div className="bg-green-600 w-3 h-3 rounded-full flex items-center justify-center">
        <div className="animate-spin">
          <SyncIcon className=" text-white scale-x-[-1] " />
        </div>
      </div>
    );
  }
  if (syncStatus === "error") {
    return (
      <div className="h-2 w-2 rounded-full bg-red-500">
        {" "}
        <PingingDot />
      </div>
    );
  }
  return null;
}
