import { useEffect, useState } from "react";
function useDebouncedState(props, value, value2) {
  const [state, setState] = useState(value2);
  useEffect(() => {
    const setTimeoutResult = setTimeout(() => {
      setState(props);
    }, value);
    return () => clearTimeout(setTimeoutResult);
  }, [props, value]);
  return state;
}
export { useDebouncedState };
