const startOrQueueSync = ({
  syncQueueRef,
  rerunRequestedRef,
  runSync,
  onSettled,
  startEvenIfRunning = false,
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
      const current = rerunRequestedRef.current;
      rerunRequestedRef.current = false;
      onSettled({
        rerunRequested: current,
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
export { startOrQueueSync };
