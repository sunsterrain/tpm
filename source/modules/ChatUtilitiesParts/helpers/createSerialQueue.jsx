export const createSerialQueue = () => {
  let value2;
  return (callback) =>
    (value2 = (async (promise) => {
      if (!promise) return callback();
      try {
        const promise2 = await promise;
        return callback(promise2);
      } catch (error) {
        return callback(undefined, error);
      }
    })(value2));
};
