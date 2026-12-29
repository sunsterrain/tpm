import { Box } from "../../shared/ui/Box.tsx";
import { useSession } from "../../services/sync/Session.ts";
import { SyncIcon } from "../../shared/icons/libraryIcons.ts";
import { PingingDot } from "../../shared/ui/layout/PingingDot.tsx";
import type { ComponentProps } from "react";

function SyncedDot(props: ComponentProps<"div">) {
  return (
    <div
      className="bg-green-600 w-3 h-3 rounded-full flex items-center justify-center"
      {...props}
    />
  );
}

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
