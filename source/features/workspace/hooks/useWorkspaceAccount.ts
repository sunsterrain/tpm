import { useMemo, useState } from "react";
import type { HostConfig } from "../../../shared/types";
import { useSession } from "../../../services/sync/Session.ts";
import { useHostedUser } from "../../account/HostedUserProvider.tsx";
import { useSyncInitiatedOnDevice } from "../../backup/syncPreferences.ts";

/** Who is signed in and how far their data has been synced to this browser. */
export function useWorkspaceAccount(serverHostConfig: HostConfig) {
  const { scheduleSync, syncEventRef, syncDetails, syncStats } = useSession();
  const { user, loadUser, cloudTokenPayload, loadCloudSyncTokenFromCookie, logout } =
    useHostedUser();
  const [syncInitiatedOnDevice, setSyncInitiatedOnDevice] = useSyncInitiatedOnDevice(false);
  const [hasSyncedBefore] = useState(() => !!syncStats?.lastSyncAt);
  const [isInitialSyncDone, setIsInitialSyncDone] = useState(false);
  const unsyncedChats = syncDetails?.unsyncedChats;
  const unsyncedReasonByChat = useMemo(
    () =>
      new Map(
        (unsyncedChats || []).map(({ chatID, reason }: { chatID: string; reason: any }) => [
          chatID,
          reason,
        ]),
      ),
    [unsyncedChats],
  );
  const isManagedSignedInUser = !!(
    serverHostConfig.managed &&
    user &&
    user.externalUserID !== "anonymous"
  );
  return {
    user,
    loadUser,
    logout,
    cloudTokenPayload,
    loadCloudSyncTokenFromCookie,
    cloudSessionKey: cloudTokenPayload?.user
      ? `${cloudTokenPayload.user.id}:${cloudTokenPayload.iat}`
      : null,
    isManagedSignedInUser,
    scheduleSync,
    syncEventRef,
    unsyncedReasonByChat,
    syncInitiatedOnDevice,
    setSyncInitiatedOnDevice,
    hasSyncedBefore,
    setIsInitialSyncDone,
    isInitialSyncPending:
      isManagedSignedInUser && !!cloudTokenPayload?.user && !hasSyncedBefore && !isInitialSyncDone,
  };
}

export type WorkspaceAccount = ReturnType<typeof useWorkspaceAccount>;
