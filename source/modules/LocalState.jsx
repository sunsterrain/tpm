import * as React from "react";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
let LocalStateApi;
function useEventListener(value, value2, element, value3) {
  element === undefined && (element = globalThis);
  value3 === undefined && (value3 = {});
  var ref = React.useRef(),
    capture = value3.capture,
    passive = value3.passive,
    once = value3.once;
  React.useEffect(
    function () {
      ref.current = value2;
    },
    [value2],
  );
  React.useEffect(
    function () {
      if (element && element.addEventListener) {
        var helper = function (value4) {
            return ref.current(value4);
          },
          options = {
            capture,
            passive,
            once,
          };
        element.addEventListener(value, helper, options);
        return function () {
          element.removeEventListener(value, helper, options);
        };
      }
    },
    [value, element, capture, passive, once],
  );
}
let options2 = {},
  options3 = {},
  callback = () =>
    globalThis.localStorage
      ? globalThis.localStorage
      : "u" > typeof globalThis && globalThis.localStorage
        ? globalThis.localStorage
        : typeof window !== "undefined" && window.localStorage
          ? window.localStorage
          : "u" > typeof localStorage
            ? localStorage
            : null;
const LocalState = (props) =>
  ((value, value2 = callback()) => {
    if (value2) {
      let options = {
        get(value3, callback2) {
          let storedValue = value2.getItem(value3),
            callback2Result =
              typeof callback2 == "function" ? callback2() : callback2;
          return storedValue === "null" && callback2 === undefined
            ? null
            : storedValue === null ||
                storedValue === "null" ||
                storedValue === undefined
              ? callback2Result
              : ((json, value4) => {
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
          let ref = React.useRef(null),
            [state, setState] = React.useState(() => get(value5, value4)),
            ref2 = React.useRef([]);
          useEventListener("storage", ({ key, newValue }) => {
            if (key === value5) {
              let state2;
              try {
                state2 = JSON.parse(newValue);
              } catch (error) {
                console.error("usePersistedState failed to parse", key, error);
                state2 = value4;
              }
              state !== state2 && setState(state2);
            }
          });
          React.useEffect(() => {
            options2[value5] ||
              (options2[value5] = {
                callbacks: [],
                value: state,
              });
            options2[value5].callbacks.push(setState);
            ref.current = {
              deregister() {
                let callbacks = options2[value5].callbacks,
                  index = callbacks.indexOf(setState);
                index > -1 && callbacks.splice(index, 1);
              },
              emit(value6) {
                if (options2[value5].value !== value6) {
                  options2[value5].value = value6;
                  options2[value5].callbacks.forEach((callback2) => {
                    setState !== callback2 &&
                      setTimeout(() => {
                        callback2(value6);
                      }, 0);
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
                for (let item of ref2.current) getResult = item(getResult);
                set(value5, getResult);
                ref.current.emit(getResult);
              }
              ref.current.deregister();
            };
          }, [value5]);
          return [
            state,
            React.useCallback(
              (callback2) => {
                {
                  let event = new Event("local-storage");
                  event.key = value5;
                  window.dispatchEvent(event);
                }
                if (typeof callback2 == "function") {
                  ref2.current.push(callback2);
                  setState((previousState) => {
                    try {
                      let callback2Result = callback2(previousState);
                      if (callback2Result === null && value4 !== undefined) {
                        value4 !== null &&
                          console.warn(
                            `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${value5} is now set to:`,
                            value4,
                          );
                        callback2Result = value4;
                      }
                      set(value5, callback2Result);
                      ref.current.emit(callback2Result);
                      return callback2Result;
                    } finally {
                      let index = ref2.current.findIndex(
                        (item) => item === callback2,
                      );
                      -1 !== index && ref2.current.splice(index, 1);
                    }
                  });
                } else {
                  let state2 = callback2;
                  if (state2 === null && value4 !== undefined) {
                    value4 !== null &&
                      console.warn(
                        `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${value5} is now set to:`,
                        value4,
                      );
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
            if (!(value4 in options3)) {
              options3[value4] = value5;
              return value5;
            }
            {
              if (value5 === options3[value4]) return value5;
              let value6 = (0, FastJsonStableStringify.default)(value5),
                value7 = (0, FastJsonStableStringify.default)(options3[value4]);
              return value6 === value7
                ? options3[value4]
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
    return React.useState;
  })("TM_" + props);
LocalStateApi = {
  f: LocalState,
};
export { LocalStateApi };
export { useEventListener };
export { LocalState };
