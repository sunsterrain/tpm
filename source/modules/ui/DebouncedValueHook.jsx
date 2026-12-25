import { useEffect, useState } from "react";
function useDebouncedState(currentValue, delay, initialValue) {
  const [debouncedValue, setDebouncedValue] = useState(initialValue);
  useEffect(() => {
    const timeoutID = setTimeout(() => {
      setDebouncedValue(currentValue);
    }, delay);
    return () => clearTimeout(timeoutID);
  }, [currentValue, delay]);
  return debouncedValue;
}
export { useDebouncedState };
