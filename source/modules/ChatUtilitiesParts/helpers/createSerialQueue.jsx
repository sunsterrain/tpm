export const createSerialQueue = () => {
  let lastPromise;
  return (runTask) =>
    (lastPromise = (async (promise) => {
      if (!promise) return runTask();
      try {
        const promise2 = await promise;
        return runTask(promise2);
      } catch (error) {
        return runTask(undefined, error);
      }
    })(lastPromise));
};
