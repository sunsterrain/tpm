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
  let n = () => {
      syncQueueRef.current === o && (syncQueueRef.current = null);
    },
    o = runSync().then(
      () => {
        n();
        let e = rerunRequestedRef.current;
        rerunRequestedRef.current = !1;
        onSettled({
          rerunRequested: e,
        });
      },
      (e) => {
        n();
        throw e;
      },
    );
  syncQueueRef.current = o;
  return o;
};
