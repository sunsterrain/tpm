import { useEffect, useState } from "react";
function useDebouncedState(currentValue, delay, initialValue) {
  const [state, setState] = useState(initialValue);
  useEffect(() => {
    const setTimeoutResult = setTimeout(() => {
      setState(currentValue);
    }, delay);
    return () => clearTimeout(setTimeoutResult);
  }, [currentValue, delay]);
  return state;
}
export { useDebouncedState };
