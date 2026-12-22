import { useCallback, useEffect, useRef, useState } from "react";
import stableStringify from "fast-json-stable-stringify";
function useEventListener(value, event, element, value3) {
  if (element === undefined) {
    element = globalThis;
  }
  if (value3 === undefined) {
    value3 = {};
  }
  const ref = useRef();
  const capture = value3.capture;
  const passive = value3.passive;
  const once = value3.once;
  useEffect(
    function () {
      ref.current = event;
    },
    [event],
  );
  useEffect(
    function () {
      if (element && element.addEventListener) {
        var handleEvent = function (value4) {
          return ref.current(value4);
        };
        var options = {
          capture,
          passive,
          once,
        };
        element.addEventListener(value, handleEvent, options);
        return function () {
          element.removeEventListener(value, handleEvent, options);
        };
      }
    },
    [value, element, capture, passive, once],
  );
}
const sharedStates = {};
const initialStates = {};
const getLocalStorage = () =>
  globalThis.localStorage
    ? globalThis.localStorage
    : typeof globalThis !== "undefined" && globalThis.localStorage
      ? globalThis.localStorage
      : typeof window !== "undefined" && window.localStorage
        ? window.localStorage
        : typeof localStorage !== "undefined"
          ? localStorage
          : null;
const createPersistedState = (props) =>
  ((value, value2 = getLocalStorage()) => {
    if (value2) {
      const options = {
        get(value3, callback2) {
          const storedValue = value2.getItem(value3);
          const callback2Result =
            typeof callback2 == "function" ? callback2() : callback2;
          if (storedValue === "null" && callback2 === undefined) return null;
          if (
            storedValue === null ||
            storedValue === "null" ||
            storedValue === undefined
          ) {
            return callback2Result;
          }
          return ((json, value4) => {
            try {
              return JSON.parse(json);
            } catch (error) {
              return value4;
            }
          })(storedValue, callback2Result);
        },
        set(value3, value4) {
          value2.setItem(value3, JSON.stringify(value4));
        },
      };
      return (value3) =>
        ((value4, value5, { get, set }) => {
          const ref = useRef(null);
          const [state, setState] = useState(() => get(value5, value4));
          const ref2 = useRef([]);
          useEventListener("storage", ({ key, newValue }) => {
            if (key === value5) {
              let parsedNewValue;
              try {
                parsedNewValue = JSON.parse(newValue);
              } catch (error) {
                console.error("usePersistedState failed to parse", key, error);
                parsedNewValue = value4;
              }
              if (state !== parsedNewValue) {
                setState(parsedNewValue);
              }
            }
          });
          useEffect(() => {
            if (!sharedStates[value5]) {
              sharedStates[value5] = {
                callbacks: [],
                value: state,
              };
            }
            sharedStates[value5].callbacks.push(setState);
            ref.current = {
              deregister() {
                const callbacks = sharedStates[value5].callbacks;
                const index = callbacks.indexOf(setState);
                if (index > -1) {
                  callbacks.splice(index, 1);
                }
              },
              emit(value6) {
                if (sharedStates[value5].value !== value6) {
                  sharedStates[value5].value = value6;
                  sharedStates[value5].callbacks.forEach((callback2) => {
                    if (setState !== callback2) {
                      setTimeout(() => {
                        callback2(value6);
                      }, 0);
                    }
                  });
                }
              },
            };
            return () => {
              if (ref2.current.length > 0) {
                console.warn(
                  "usePersistedState is unmounting with pending updates, flushing to storage",
                );
                let getResult = get(value5, value4);
                for (const item of ref2.current) getResult = item(getResult);
                set(value5, getResult);
                ref.current.emit(getResult);
              }
              ref.current.deregister();
            };
          }, [value5]);
          return [
            state,
            useCallback(
              (callback2) => {
                {
                  const event = new Event("local-storage");
                  event.key = value5;
                  window.dispatchEvent(event);
                }
                if (typeof callback2 == "function") {
                  ref2.current.push(callback2);
                  setState((previousState) => {
                    try {
                      let callback2Result = callback2(previousState);
                      if (callback2Result === null && value4 !== undefined) {
                        if (value4 !== null) {
                          console.warn(
                            `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${value5} is now set to:`,
                            value4,
                          );
                        }
                        callback2Result = value4;
                      }
                      set(value5, callback2Result);
                      ref.current.emit(callback2Result);
                      return callback2Result;
                    } finally {
                      const index = ref2.current.findIndex(
                        (item) => item === callback2,
                      );
                      if (index !== -1) {
                        ref2.current.splice(index, 1);
                      }
                    }
                  });
                } else {
                  let state2 = callback2;
                  if (state2 === null && value4 !== undefined) {
                    if (value4 !== null) {
                      console.warn(
                        `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${value5} is now set to:`,
                        value4,
                      );
                    }
                    state2 = value4;
                  }
                  set(value5, state2);
                  setState(state2);
                  ref.current.emit(state2);
                }
              },
              [value4, set, value5],
            ),
          ];
        })(
          ((value4, value5) => {
            if (!(value4 in initialStates)) {
              initialStates[value4] = value5;
              return value5;
            }
            {
              if (value5 === initialStates[value4]) return value5;
              const value6 = stableStringify(value5);
              const value7 = stableStringify(initialStates[value4]);
              return value6 === value7
                ? initialStates[value4]
                : (console.error(
                    `⚠️ createPersistedState: inconsistant initialState provided for key ${value4} (changed from ${value7} to ${value6}). This can lead to unexpected behavior. usePersistedState should always be created with the same initialState for the same key.`,
                  ),
                  value5);
            }
          })(value, value3),
          value,
          options,
        );
    }
    return useState;
  })("TM_" + props);
export { useEventListener };
export { createPersistedState };
