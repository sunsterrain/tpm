import { captureException } from "@sentry/browser";
export let createSyncExecutor = () => {
  let items = [];
  return {
    exec: (callback) => {
      if ("function" != typeof callback)
        throw Error("exec must be called with a function");
      if ("AsyncFunction" === callback.constructor.name)
        throw Error("Async functions are not supported");
      try {
        let callback5 = callback();
        if ("function" != typeof callback5 && void 0 !== callback5)
          throw Error(
            `Function "${callback.name}" must return another function or undefined. Got ${typeof callback5} instead (${JSON.stringify(callback5)})`,
          );
        callback5 && items.push(callback5);
      } catch (error) {
        console.error("safe executor error ", error);
        captureException(error);
      }
    },
    returnValues: items,
  };
};
