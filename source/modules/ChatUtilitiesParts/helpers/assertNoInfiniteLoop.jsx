export function assertNoInfiniteLoop(value2, value3 = 100, value4 = 1e4) {
  if (!window._functionCallMonitor) {
    window._functionCallMonitor = {};
  }
  if (!window._functionCallMonitor[value2]) {
    window._functionCallMonitor[value2] = {
      callHistory: [],
      totalCalls: 0,
    };
  }
  const value5 = window._functionCallMonitor[value2];
  const now = Date.now();
  for (
    value5.callHistory.push(now), value5.totalCalls++;
    value5.callHistory.length > 0 && value5.callHistory[0] < now - value4;

  )
    value5.callHistory.shift();
  if (value5.callHistory.length > value3)
    throw Error(
      `Potential infinite loop detected: '${value2}' was called more than ${value3} times in ${value4 / 1e3} seconds (total calls: ${value5.totalCalls})`,
    );
}
