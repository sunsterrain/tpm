/** Runs `fn`, or returns the promise of a call with the same key that is still running. */
export const dedupePendingCall = <Result>({
  pendingCalls,
  key,
  fn,
}: {
  pendingCalls: Map<string, Promise<Result>>;
  key: string;
  fn: () => Result | Promise<Result>;
}): Promise<Result> => {
  if (!pendingCalls.has(key)) {
    const promise = (async () => fn())();
    pendingCalls.set(key, promise);
    const handleDeletePendingCalls = () => pendingCalls.delete(key);
    promise.then(handleDeletePendingCalls, handleDeletePendingCalls);
  }
  return pendingCalls.get(key)!;
};
