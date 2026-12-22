const dedupePendingCall = ({ pendingCalls, key, fn }) => {
  if (!pendingCalls.has(key)) {
    const promise = (async () => fn())();
    pendingCalls.set(key, promise);
    const handleDeletePendingCalls = () => pendingCalls.delete(key);
    promise.then(handleDeletePendingCalls, handleDeletePendingCalls);
  }
  return pendingCalls.get(key);
};
export { dedupePendingCall };
