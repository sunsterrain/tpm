import { useCallback, useEffect, useRef, useState } from "react";
import stableStringify from "fast-json-stable-stringify";
function useEventListener(eventName, event, element, listenerOptions) {
  if (element === undefined) {
    element = globalThis;
  }
  if (listenerOptions === undefined) {
    listenerOptions = {};
  }
  const ref = useRef();
  const capture = listenerOptions.capture;
  const passive = listenerOptions.passive;
  const once = listenerOptions.once;
  useEffect(
    function () {
      ref.current = event;
    },
    [event],
  );
  useEffect(
    function () {
      if (element && element.addEventListener) {
        var handleEvent = function (storageEvent) {
          return ref.current(storageEvent);
        };
        var options = {
          capture,
          passive,
          once,
        };
        element.addEventListener(eventName, handleEvent, options);
        return function () {
          element.removeEventListener(eventName, handleEvent, options);
        };
      }
    },
    [eventName, element, capture, passive, once],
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
  ((storageKey, storage = getLocalStorage()) => {
    if (storage) {
      const options = {
        get(itemKey, getDefaultValue) {
          const storedValue = storage.getItem(itemKey);
          const callback2Result =
            typeof getDefaultValue == "function"
              ? getDefaultValue()
              : getDefaultValue;
          if (storedValue === "null" && getDefaultValue === undefined)
            return null;
          if (
            storedValue === null ||
            storedValue === "null" ||
            storedValue === undefined
          ) {
            return callback2Result;
          }
          return ((json, fallbackValue) => {
            try {
              return JSON.parse(json);
            } catch (error) {
              return fallbackValue;
            }
          })(storedValue, callback2Result);
        },
        set(itemKey, newValue) {
          storage.setItem(itemKey, JSON.stringify(newValue));
        },
      };
      return (stateKey) =>
        ((initialValue, sharedStateKey, { get, set }) => {
          const ref = useRef(null);
          const [state, setState] = useState(() =>
            get(sharedStateKey, initialValue),
          );
          const subscriptionRef = useRef([]);
          useEventListener("storage", ({ key, newValue }) => {
            if (key === sharedStateKey) {
              let parsedNewValue;
              try {
                parsedNewValue = JSON.parse(newValue);
              } catch (error) {
                console.error("usePersistedState failed to parse", key, error);
                parsedNewValue = initialValue;
              }
              if (state !== parsedNewValue) {
                setState(parsedNewValue);
              }
            }
          });
          useEffect(() => {
            if (!sharedStates[sharedStateKey]) {
              sharedStates[sharedStateKey] = {
                callbacks: [],
                value: state,
              };
            }
            sharedStates[sharedStateKey].callbacks.push(setState);
            ref.current = {
              deregister() {
                const callbacks = sharedStates[sharedStateKey].callbacks;
                const index = callbacks.indexOf(setState);
                if (index > -1) {
                  callbacks.splice(index, 1);
                }
              },
              emit(nextValue) {
                if (sharedStates[sharedStateKey].value !== nextValue) {
                  sharedStates[sharedStateKey].value = nextValue;
                  sharedStates[sharedStateKey].callbacks.forEach(
                    (notifySubscriber) => {
                      if (setState !== notifySubscriber) {
                        setTimeout(() => {
                          notifySubscriber(nextValue);
                        }, 0);
                      }
                    },
                  );
                }
              },
            };
            return () => {
              if (subscriptionRef.current.length > 0) {
                console.warn(
                  "usePersistedState is unmounting with pending updates, flushing to storage",
                );
                let getResult = get(sharedStateKey, initialValue);
                for (const item of subscriptionRef.current)
                  getResult = item(getResult);
                set(sharedStateKey, getResult);
                ref.current.emit(getResult);
              }
              ref.current.deregister();
            };
          }, [sharedStateKey]);
          return [
            state,
            useCallback(
              (nextStateOrUpdater) => {
                {
                  const event = new Event("local-storage");
                  event.key = sharedStateKey;
                  window.dispatchEvent(event);
                }
                if (typeof nextStateOrUpdater == "function") {
                  subscriptionRef.current.push(nextStateOrUpdater);
                  setState((previousState) => {
                    try {
                      let nextStateOrUpdaterResult =
                        nextStateOrUpdater(previousState);
                      if (
                        nextStateOrUpdaterResult === null &&
                        initialValue !== undefined
                      ) {
                        if (initialValue !== null) {
                          console.warn(
                            `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${sharedStateKey} is now set to:`,
                            initialValue,
                          );
                        }
                        nextStateOrUpdaterResult = initialValue;
                      }
                      set(sharedStateKey, nextStateOrUpdaterResult);
                      ref.current.emit(nextStateOrUpdaterResult);
                      return nextStateOrUpdaterResult;
                    } finally {
                      const index = subscriptionRef.current.findIndex(
                        (item) => item === nextStateOrUpdater,
                      );
                      if (index !== -1) {
                        subscriptionRef.current.splice(index, 1);
                      }
                    }
                  });
                } else {
                  let nextState = nextStateOrUpdater;
                  if (nextState === null && initialValue !== undefined) {
                    if (initialValue !== null) {
                      console.warn(
                        `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${sharedStateKey} is now set to:`,
                        initialValue,
                      );
                    }
                    nextState = initialValue;
                  }
                  set(sharedStateKey, nextState);
                  setState(nextState);
                  ref.current.emit(nextState);
                }
              },
              [initialValue, set, sharedStateKey],
            ),
          ];
        })(
          ((registeredKey, initialValue) => {
            if (!(registeredKey in initialStates)) {
              initialStates[registeredKey] = initialValue;
              return initialValue;
            }
            {
              if (initialValue === initialStates[registeredKey])
                return initialValue;
              const initialValueJson = stableStringify(initialValue);
              const knownValueJson = stableStringify(
                initialStates[registeredKey],
              );
              return initialValueJson === knownValueJson
                ? initialStates[registeredKey]
                : (console.error(
                    `⚠️ createPersistedState: inconsistant initialState provided for key ${registeredKey} (changed from ${knownValueJson} to ${initialValueJson}). This can lead to unexpected behavior. usePersistedState should always be created with the same initialState for the same key.`,
                  ),
                  initialValue);
            }
          })(storageKey, stateKey),
          storageKey,
          options,
        );
    }
    return useState;
  })("TM_" + props);
export { useEventListener };
export { createPersistedState };
