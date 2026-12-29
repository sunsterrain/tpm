export const startOrQueueSync = ({
  syncQueueRef,
  rerunRequestedRef,
  runSync,
  onSettled,
  startEvenIfRunning = false,
}: {
  syncQueueRef: { current: any };
  rerunRequestedRef: { current: any };
  runSync: () => Promise<void>;
  onSettled: (...args: any[]) => void;
  startEvenIfRunning?: boolean;
}) => {
  if (syncQueueRef.current && !startEvenIfRunning) {
    rerunRequestedRef.current = true;
    return null;
  }
  const clearSyncQueue = () => {
    if (syncQueueRef.current === syncQueue) {
      syncQueueRef.current = null;
    }
  };
  const syncQueue = runSync().then(
    () => {
      clearSyncQueue();
      const wasRerunRequested = rerunRequestedRef.current;
      rerunRequestedRef.current = false;
      onSettled({
        rerunRequested: wasRerunRequested,
      });
    },
    (error) => {
      clearSyncQueue();
      throw error;
    },
  );
  syncQueueRef.current = syncQueue;
  return syncQueue;
};
