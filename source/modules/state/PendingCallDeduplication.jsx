let PendingCallDeduplicationApi;
PendingCallDeduplicationApi = {
  f: ({
    pendingCalls,
    key,
    fn: r
  }) => {
    if (!pendingCalls.has(key)) {
      let n = (async () => r())();
      pendingCalls.set(key, n);
      let i = () => pendingCalls.delete(key);
      n.then(i, i);
    }
    return pendingCalls.get(key);
  }
};
export { PendingCallDeduplicationApi };
