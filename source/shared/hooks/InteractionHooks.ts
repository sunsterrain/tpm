import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

export function useDebouncedValue<Value>(currentValue: Value, delay: number) {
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

export function useClickOutside(
  ref: RefObject<HTMLElement | null>,
  onClickOutside: (event: MouseEvent | TouchEvent) => void,
) {
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (!(!ref.current || ref.current.contains(event.target as Node))) {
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
