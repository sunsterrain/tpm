import { captureException } from "@sentry/browser";
export let createSyncExecutor = () => {
  let items = [];
  return {
    exec: (callback) => {
      if (typeof callback != "function")
        throw Error("exec must be called with a function");
      if (callback.constructor.name === "AsyncFunction")
        throw Error("Async functions are not supported");
      try {
        let callback5 = callback();
        if (typeof callback5 != "function" && callback5 !== undefined)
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
