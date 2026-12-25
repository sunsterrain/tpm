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
