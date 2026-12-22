export let createSerialQueue = () => {
  let value2;
  return (callback) =>
    (value2 = (async (promise) => {
      if (!promise) return callback();
      try {
        let value3 = await promise;
        return callback(value3);
      } catch (error) {
        return callback(undefined, error);
      }
    })(value2));
};
