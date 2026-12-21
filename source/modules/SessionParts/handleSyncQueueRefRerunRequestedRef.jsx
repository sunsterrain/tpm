export const handleSyncQueueRefRerunRequestedRef = ({
  syncQueueRef,
  rerunRequestedRef,
  runSync,
  onSettled,
  startEvenIfRunning = !1,
}) => {
  if (syncQueueRef.current && !startEvenIfRunning) {
    rerunRequestedRef.current = !0;
    return null;
  }
  let callback = () => {
      syncQueueRef.current === value && (syncQueueRef.current = null);
    },
    value = runSync().then(
      () => {
        callback();
        let current = rerunRequestedRef.current;
        rerunRequestedRef.current = !1;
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
