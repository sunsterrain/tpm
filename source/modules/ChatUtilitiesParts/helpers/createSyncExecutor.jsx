import { captureException } from "@sentry/browser";
export const createSyncExecutor = () => {
  const returnValues = [];
  return {
    exec: (callback) => {
      if (typeof callback != "function")
        throw Error("exec must be called with a function");
      if (callback.constructor.name === "AsyncFunction")
        throw Error("Async functions are not supported");
      try {
        const returnValue = callback();
        if (typeof returnValue != "function" && returnValue !== undefined)
          throw Error(
            `Function "${callback.name}" must return another function or undefined. Got ${typeof returnValue} instead (${JSON.stringify(returnValue)})`,
          );
        if (returnValue) {
          returnValues.push(returnValue);
        }
      } catch (error) {
        console.error("safe executor error ", error);
        captureException(error);
      }
    },
    returnValues,
  };
};
