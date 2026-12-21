const PendingCallDeduplication = ({ pendingCalls, key, fn: fn }) => {
  if (!pendingCalls.has(key)) {
    let promise = (async () => fn())();
    pendingCalls.set(key, promise);
    let helper = () => pendingCalls.delete(key);
    promise.then(helper, helper);
  }
  return pendingCalls.get(key);
};
export { PendingCallDeduplication };
