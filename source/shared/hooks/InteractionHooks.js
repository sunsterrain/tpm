import { useEffect, useRef, useState } from "react";

export function useDebouncedValue(currentValue, delay) {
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

export const useIsFirstRender = () => {
  const isFirstRenderRef = useRef(true);
  useEffect(() => {
    isFirstRenderRef.current = false;
  }, []);
  return isFirstRenderRef.current;
};

export function useClickOutside(ref, onClickOutside) {
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!(!ref.current || ref.current.contains(event.target))) {
        onClickOutside(event);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("touchstart", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
    };
  }, [ref, onClickOutside]);
}
