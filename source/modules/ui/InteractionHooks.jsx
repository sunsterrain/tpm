import { useEffect, useRef, useState } from "react";
function useDebouncedValue(currentValue, delay) {
  const [debouncedValue, setDebouncedValue] = useState(currentValue);
  useEffect(() => {
    const timeoutID = setTimeout(() => {
      setDebouncedValue(currentValue);
    }, delay);
    return () => {
      clearTimeout(timeoutID);
    };
  }, [currentValue, delay]);
  return debouncedValue;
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
