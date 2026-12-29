import { Box } from "../../shared/ui/Box.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { SyncIcon } from "../../shared/icons/libraryIcons.ts";
import { PingingDot } from "../../shared/ui/layout/PingingDot.tsx";
import { SyncedDot } from "./SyncedDot.tsx";

export function SyncStatusIndicator() {
  const { syncStatus } = useSession();
  if (syncStatus === "scheduled") {
    return <Box box="2" rounded="full" fill="orange" />;
  }
  if (syncStatus === "started") {
    return (
      <SyncedDot>
        <Box animate="spin">
          <SyncIcon className=" text-white scale-x-[-1] " />
        </Box>
      </SyncedDot>
    );
  }
  if (syncStatus === "error") {
    return (
      <Box box="2" rounded="full" fill="dot">
        {" "}
        <PingingDot />
      </Box>
    );
  }
  return null;
}
