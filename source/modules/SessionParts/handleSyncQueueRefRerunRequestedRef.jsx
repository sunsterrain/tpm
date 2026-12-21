export const handleSyncQueueRefRerunRequestedRef = ({
  syncQueueRef,
  rerunRequestedRef,
  runSync,
  onSettled,
  startEvenIfRunning = !1
}) => {
  if (syncQueueRef.current && !startEvenIfRunning) return rerunRequestedRef.current = !0, null;
  let n = () => {
      syncQueueRef.current === o && (syncQueueRef.current = null);
    },
    o = runSync().then(() => {
      n();
      let e = rerunRequestedRef.current;
      rerunRequestedRef.current = !1, onSettled({
        rerunRequested: e
      });
    }, e => {
      throw n(), e;
    });
  return syncQueueRef.current = o, o;
};
