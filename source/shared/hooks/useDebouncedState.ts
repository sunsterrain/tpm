import { useEffect, useState } from "react";

export function useDebouncedState<Value>(
  currentValue: Value,
  delay: number,
  initialValue: Value | (() => Value),
) {
  const [debouncedValue, setDebouncedValue] = useState(initialValue);
  useEffect(() => {
    const timeoutID = setTimeout(() => {
      setDebouncedValue(currentValue);
    }, delay);
    return () => clearTimeout(timeoutID);
  }, [currentValue, delay]);
  return debouncedValue;
}
