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
  const callback = () => {
    if (syncQueueRef.current === syncQueue) {
      syncQueueRef.current = null;
    }
  };
  const syncQueue = runSync().then(
    () => {
      callback();
      const current = rerunRequestedRef.current;
      rerunRequestedRef.current = false;
      onSettled({
        rerunRequested: current,
      });
    },
    (error) => {
      callback();
      throw error;
    },
  );
  syncQueueRef.current = syncQueue;
  return syncQueue;
};
export { startOrQueueSync };
