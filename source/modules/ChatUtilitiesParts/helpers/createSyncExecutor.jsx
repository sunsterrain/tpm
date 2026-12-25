import { captureException } from "@sentry/browser";
export const createSyncExecutor = () => {
  const returnValues = [];
  return {
    exec: (runQuery) => {
      if (typeof runQuery != "function")
        throw Error("exec must be called with a function");
      if (runQuery.constructor.name === "AsyncFunction")
        throw Error("Async functions are not supported");
      try {
        const returnValue = runQuery();
        if (typeof returnValue != "function" && returnValue !== undefined)
          throw Error(
            `Function "${runQuery.name}" must return another function or undefined. Got ${typeof returnValue} instead (${JSON.stringify(returnValue)})`,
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
