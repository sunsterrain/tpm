import { useEffect, useRef, useState } from "react";
function useDebouncedValue(elevenAPIKey, value2) {
  const [state, setState] = useState(elevenAPIKey);
  useEffect(() => {
    const setTimeoutResult = setTimeout(() => {
      setState(elevenAPIKey);
    }, value2);
    return () => {
      clearTimeout(setTimeoutResult);
    };
  }, [elevenAPIKey, value2]);
  return state;
}
const useIsFirstRender = () => {
  const ref = useRef(true);
  useEffect(() => {
    ref.current = false;
  }, []);
  return ref.current;
};
function useClickOutside(ref, callback) {
  useEffect(() => {
    const handleEvent = (event) => {
      if (!(!ref.current || ref.current.contains(event.target))) {
        callback(event);
      }
    };
    document.addEventListener("mousedown", handleEvent);
    document.addEventListener("touchstart", handleEvent);
    return () => {
      document.removeEventListener("mousedown", handleEvent);
      document.removeEventListener("touchstart", handleEvent);
    };
  }, [ref, callback]);
}
export { useDebouncedValue, useClickOutside, useIsFirstRender };
