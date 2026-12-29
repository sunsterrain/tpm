import { captureException } from "@sentry/browser";

/** Runs tasks one after another. Each task gets the result, or the error, of the one before. */
export const createSerialQueue = <Result = any>() => {
  let lastPromise: Promise<Result> | undefined;
  return (runTask: (previous?: Result, error?: unknown) => Result | Promise<Result>) => {
    const runAfterPrevious = async (promise?: Promise<Result>) => {
      if (!promise) return runTask();
      try {
        const input = await promise;
        return runTask(input);
      } catch (error) {
        return runTask(undefined, error);
      }
    };
    lastPromise = runAfterPrevious(lastPromise);
    return lastPromise;
  };
};

export const createSyncExecutor = () => {
  const returnValues: Array<() => void> = [];
  return {
    exec: (runQuery: () => (() => void) | void) => {
      if (typeof runQuery != "function") throw Error("exec must be called with a function");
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

export const pipeAsync =
  <Value>(items: Array<(value: Value) => Value | Promise<Value>>) =>
  (initialValue: Value | Promise<Value>): Promise<Value> =>
    items.reduce<Value | Promise<Value>>(
      async (accumulator, item) => item(await accumulator),
      initialValue,
    ) as Promise<Value>;

export function assertNoInfiniteLoop(functionName: string, maxCalls = 100, timeWindowMs = 10_000) {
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
  callMonitor.callHistory.push(now);
  callMonitor.totalCalls++;
  while (callMonitor.callHistory.length > 0 && callMonitor.callHistory[0] < now - timeWindowMs)
    callMonitor.callHistory.shift();
  if (callMonitor.callHistory.length > maxCalls)
    throw Error(
      `Potential infinite loop detected: '${functionName}' was called more than ${maxCalls} times in ${timeWindowMs / 1000} seconds (total calls: ${callMonitor.totalCalls})`,
    );
}
