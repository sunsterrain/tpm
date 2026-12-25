export const createSerialQueue = () => {
  let lastPromise;
  return (runTask) => {
    const runAfterPrevious = async (promise) => {
      if (!promise) return runTask();
      try {
        const promise2 = await promise;
        return runTask(promise2);
      } catch (error) {
        return runTask(undefined, error);
      }
    };
    return (lastPromise = runAfterPrevious(lastPromise));
  };
};
