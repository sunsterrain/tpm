import { useEffect, useRef, useState } from "react";
function useDebouncedValue(currentValue, delay) {
  const [state, setState] = useState(currentValue);
  useEffect(() => {
    const setTimeoutResult = setTimeout(() => {
      setState(currentValue);
    }, delay);
    return () => {
      clearTimeout(setTimeoutResult);
    };
  }, [currentValue, delay]);
  return state;
}
const useIsFirstRender = () => {
  const ref = useRef(true);
  useEffect(() => {
    ref.current = false;
  }, []);
  return ref.current;
};
function useClickOutside(ref, onClickOutside) {
  useEffect(() => {
    const handleEvent = (event) => {
      if (!(!ref.current || ref.current.contains(event.target))) {
        onClickOutside(event);
      }
    };
    document.addEventListener("mousedown", handleEvent);
    document.addEventListener("touchstart", handleEvent);
    return () => {
      document.removeEventListener("mousedown", handleEvent);
      document.removeEventListener("touchstart", handleEvent);
    };
  }, [ref, onClickOutside]);
}
export { useDebouncedValue, useClickOutside, useIsFirstRender };
