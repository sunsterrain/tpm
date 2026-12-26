import { useCallback, useEffect, useRef, useState } from "react";
import stableStringify from "fast-json-stable-stringify";

export function useEventListener(eventName, event, element, listenerOptions) {
  if (element === undefined) {
    element = globalThis;
  }
  if (listenerOptions === undefined) {
    listenerOptions = {};
  }
  const handlerRef = useRef();
  const capture = listenerOptions.capture;
  const passive = listenerOptions.passive;
  const once = listenerOptions.once;
  useEffect(
    function () {
      handlerRef.current = event;
    },
    [event],
  );
  useEffect(
    function () {
      if (element && element.addEventListener) {
        const handleEvent = function (storageEvent) {
          return handlerRef.current(storageEvent);
        };
        const options = {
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
const getLocalStorage = () => {
  if (globalThis.localStorage) return globalThis.localStorage;
  if (typeof globalThis !== "undefined" && globalThis.localStorage)
    return globalThis.localStorage;
  if (typeof window !== "undefined" && window.localStorage)
    return window.localStorage;
  if (typeof localStorage !== "undefined") return localStorage;
  return null;
};

function registerInitialState(registeredKey, initialValue) {
  if (!(registeredKey in initialStates)) {
    initialStates[registeredKey] = initialValue;
    return initialValue;
  }
  {
    if (initialValue === initialStates[registeredKey]) return initialValue;
    const initialValueJson = stableStringify(initialValue);
    const knownValueJson = stableStringify(initialStates[registeredKey]);
    if (initialValueJson === knownValueJson) {
      return initialStates[registeredKey];
    }
    console.error(
      `⚠️ createPersistedState: inconsistant initialState provided for key ${registeredKey} (changed from ${knownValueJson} to ${initialValueJson}). This can lead to unexpected behavior. usePersistedState should always be created with the same initialState for the same key.`,
    );
    return initialValue;
  }
}

function useSharedPersistedState(initialValue, sharedStateKey, { get, set }) {
  const storeRef = useRef(null);
  const [sharedValue, setSharedValue] = useState(() =>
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
      if (sharedValue !== parsedNewValue) {
        setSharedValue(parsedNewValue);
      }
    }
  });
  useEffect(() => {
    if (!sharedStates[sharedStateKey]) {
      sharedStates[sharedStateKey] = {
        callbacks: [],
        value: sharedValue,
      };
    }
    sharedStates[sharedStateKey].callbacks.push(setSharedValue);
    storeRef.current = {
      deregister() {
        const callbacks = sharedStates[sharedStateKey].callbacks;
        const callbackIndex = callbacks.indexOf(setSharedValue);
        if (callbackIndex > -1) {
          callbacks.splice(callbackIndex, 1);
        }
      },
      emit(nextValue) {
        if (sharedStates[sharedStateKey].value !== nextValue) {
          sharedStates[sharedStateKey].value = nextValue;
          sharedStates[sharedStateKey].callbacks.forEach((notifySubscriber) => {
            if (setSharedValue !== notifySubscriber) {
              setTimeout(() => {
                notifySubscriber(nextValue);
              }, 0);
            }
          });
        }
      },
    };
    return () => {
      if (subscriptionRef.current.length > 0) {
        console.warn(
          "usePersistedState is unmounting with pending updates, flushing to storage",
        );
        let storedValue = get(sharedStateKey, initialValue);
        for (const item of subscriptionRef.current)
          storedValue = item(storedValue);
        set(sharedStateKey, storedValue);
        storeRef.current.emit(storedValue);
      }
      storeRef.current.deregister();
    };
  }, [sharedStateKey]);
  return [
    sharedValue,
    useCallback(
      (nextStateOrUpdater) => {
        {
          const event = new Event("local-storage");
          event.key = sharedStateKey;
          window.dispatchEvent(event);
        }
        if (typeof nextStateOrUpdater == "function") {
          subscriptionRef.current.push(nextStateOrUpdater);
          setSharedValue((previousState) => {
            try {
              let nextValue = nextStateOrUpdater(previousState);
              if (nextValue === null && initialValue !== undefined) {
                if (initialValue !== null) {
                  console.warn(
                    `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${sharedStateKey} is now set to:`,
                    initialValue,
                  );
                }
                nextValue = initialValue;
              }
              set(sharedStateKey, nextValue);
              storeRef.current.emit(nextValue);
              return nextValue;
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
          setSharedValue(nextState);
          storeRef.current.emit(nextState);
        }
      },
      [initialValue, set, sharedStateKey],
    ),
  ];
}

function parseJSONWithFallback(json, fallbackValue) {
  try {
    return JSON.parse(json);
  } catch (error) {
    return fallbackValue;
  }
}

function createStorageStateHook(storageKey, storage = getLocalStorage()) {
  if (storage) {
    const jsonStorage = {
      get(itemKey, getDefaultValue) {
        const storedValue = storage.getItem(itemKey);
        const defaultValue =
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
          return defaultValue;
        }
        return parseJSONWithFallback(storedValue, defaultValue);
      },
      set(itemKey, newValue) {
        storage.setItem(itemKey, JSON.stringify(newValue));
      },
    };
    return (stateKey) =>
      useSharedPersistedState(
        registerInitialState(storageKey, stateKey),
        storageKey,
        jsonStorage,
      );
  }
  return useState;
}

export const createPersistedState = (settingName) =>
  createStorageStateHook("TM_" + settingName);
