import {
  defineProperties,
  spreadValues,
  exitIntentSettings,
  getOwnPropertyDescriptors,
  runContextualHandler,
  jsCookie,
  isMobileDevice,
  createDebouncedTrigger,
  removeActivityListeners,
  addActivityListeners,
  isDesktopDevice,
} from "../../ChatPage.jsx";
import * as React from "react";
export function chatWorkspaceHandler(value = {}) {
  let definePropertiesResult = defineProperties(
      spreadValues({}, exitIntentSettings),
      getOwnPropertyDescriptors({
        cookie: spreadValues(
          spreadValues({}, exitIntentSettings.cookie),
          value?.cookie,
        ),
        desktop: spreadValues(
          spreadValues({}, exitIntentSettings.desktop),
          value?.desktop,
        ),
        mobile: spreadValues(
          spreadValues({}, exitIntentSettings.mobile),
          value?.mobile,
        ),
      }),
    ),
    [state, setState] = React.useState(definePropertiesResult),
    [flag16, setFlag16] = React.useState(false),
    [flag17, setFlag17] = React.useState(false),
    current = React.useRef([]).current,
    ref2 = React.useRef(false),
    { mobile, desktop, cookie } = state;
  ref2.current = flag17 || flag16;
  let handleMouseleave = React.useCallback(() => {
      if (!ref2.current) {
        setFlag16(true);
        current
          .filter((item) => {
            var items, context;
            return (
              ((items = item.context) == null
                ? undefined
                : items.filter(
                    (item2) => item2 !== "onDesktop" && item2 !== "onMobile",
                  ).length) === 0 ||
              ((context = item.context) == null
                ? undefined
                : context.includes("onTrigger"))
            );
          })
          .forEach(runContextualHandler);
      }
    }, []),
    value3 = React.useCallback(() => {
      jsCookie.set(cookie.key, "true", {
        expires: cookie.daysToExpire,
        sameSite: "Strict",
      });
      current
        .filter((item) => {
          var context;
          return (context = item.context) == null
            ? undefined
            : context.includes("onUnsubscribe");
        })
        .forEach(runContextualHandler);
      setFlag17(true);
    }, [cookie?.key]),
    callback2 = React.useCallback(() => {
      jsCookie.remove(cookie?.key, {
        sameSite: "Strict",
      });
      window.onbeforeunload = null;
      setFlag16(false);
      setFlag17(false);
    }, [cookie?.key]),
    value4 = React.useCallback(() => {
      callback2();
      setState(definePropertiesResult);
    }, []),
    value5 = React.useCallback((value6) => {
      let found = current.find((item) => item.id === value6.id),
        definePropertiesResult2 = defineProperties(
          spreadValues({}, value6),
          getOwnPropertyDescriptors({
            context: value6?.context || [],
          }),
        );
      if (found) {
        current[current.indexOf(found)] = definePropertiesResult2;
        return;
      }
      current.push(definePropertiesResult2);
    }, []),
    value7 = React.useCallback(
      (value6 = exitIntentSettings) => {
        callback2();
        setState((previousState) =>
          defineProperties(
            spreadValues(spreadValues({}, previousState || {}), value6 || {}),
            getOwnPropertyDescriptors({
              cookie: spreadValues(
                spreadValues({}, previousState?.cookie || {}),
                value6?.cookie || {},
              ),
              desktop: spreadValues(
                spreadValues({}, previousState?.desktop || {}),
                value6?.desktop || {},
              ),
              mobile: spreadValues(
                spreadValues({}, previousState?.mobile || {}),
                value6?.mobile || {},
              ),
            }),
          ),
        );
      },
      [state],
    );
  React.useEffect(() => {
    setFlag17(jsCookie.get(cookie.key) === "true");
  }, []);
  React.useEffect(() => {
    if (isMobileDevice()) {
      let { execute, abort } = createDebouncedTrigger(
        handleMouseleave,
        1e3 * mobile?.delayInSecondsToTrigger,
      );
      return ref2.current
        ? void removeActivityListeners(execute)
        : (isMobileDevice() &&
            mobile?.triggerOnIdle &&
            (removeActivityListeners(execute), addActivityListeners(execute)),
          () => {
            abort();
            removeActivityListeners(execute);
          });
    }
    if (isDesktopDevice()) {
      let { execute, abort } = createDebouncedTrigger(
        handleMouseleave,
        1e3 * desktop?.delayInSecondsToTrigger,
      );
      desktop != null && desktop.triggerOnIdle && addActivityListeners(execute);
      desktop != null &&
        desktop.triggerOnMouseLeave &&
        document.body.addEventListener("mouseleave", handleMouseleave);
      desktop != null &&
        desktop.useBeforeUnload &&
        (window.onbeforeunload = () => {
          if (!ref2.current) {
            handleMouseleave();
            return "";
          }
        });
      return () => {
        abort();
        removeActivityListeners(execute);
        document.body.removeEventListener("mouseleave", handleMouseleave);
      };
    }
  });
  return {
    settings: state,
    resetState: callback2,
    isTriggered: flag16,
    unsubscribe: value3,
    resetSettings: value4,
    updateSettings: value7,
    isUnsubscribed: flag17,
    registerHandler: value5,
    willBeTriggered: !(flag17 || flag16),
  };
}
