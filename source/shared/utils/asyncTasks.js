import { captureException } from "@sentry/browser";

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

export const pipeAsync = (items) => (initialValue) =>
  items.reduce(
    async (accumulator, item) => item(await accumulator),
    initialValue,
  );

export function assertNoInfiniteLoop(
  functionName,
  maxCalls = 100,
  timeWindowMs = 1e4,
) {
  if (!window._functionCallMonitor) {
    window._functionCallMonitor = {};
  }
  if (!window._functionCallMonitor[functionName]) {
    window._functionCallMonitor[functionName] = {
      callHistory: [],
      totalCalls: 0,
    };
  }
  const callMonitor = window._functionCallMonitor[functionName];
  const now = Date.now();
  for (
    callMonitor.callHistory.push(now), callMonitor.totalCalls++;
    callMonitor.callHistory.length > 0 &&
    callMonitor.callHistory[0] < now - timeWindowMs;

  )
    callMonitor.callHistory.shift();
  if (callMonitor.callHistory.length > maxCalls)
    throw Error(
      `Potential infinite loop detected: '${functionName}' was called more than ${maxCalls} times in ${timeWindowMs / 1e3} seconds (total calls: ${callMonitor.totalCalls})`,
    );
}
