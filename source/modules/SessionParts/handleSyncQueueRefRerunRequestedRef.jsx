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
  let callback = () => {
      syncQueueRef.current === value && (syncQueueRef.current = null);
    },
    value = runSync().then(
      () => {
        callback();
        let current = rerunRequestedRef.current;
        rerunRequestedRef.current = false;
        onSettled({
          rerunRequested: current,
        });
      },
      (value2) => {
        callback();
        throw value2;
      },
    );
  syncQueueRef.current = value;
  return value;
};
export { startOrQueueSync };
