export function createDebouncedTrigger(callback2, value = 200) {
  let setTimeoutResult;
  return {
    execute(value2) {
      clearTimeout(setTimeoutResult);
      setTimeoutResult = setTimeout(() => callback2(value2), value);
    },
    abort() {
      clearTimeout(setTimeoutResult);
    },
  };
}
