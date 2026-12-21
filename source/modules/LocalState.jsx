import * as React from "react";
import * as FastJsonStableStringify from "fast-json-stable-stringify";
let LocalStateApi;
function useEventListener(r, n, o, i) {
  void 0 === o && (o = globalThis);
  void 0 === i && (i = {});
  var a = React.useRef(),
    capture = i.capture,
    passive = i.passive,
    once = i.once;
  React.useEffect(
    function () {
      a.current = n;
    },
    [n],
  );
  React.useEffect(
    function () {
      if (o && o.addEventListener) {
        var e = function (e) {
            return a.current(e);
          },
          t = {
            capture,
            passive,
            once,
          };
        o.addEventListener(r, e, t);
        return function () {
          o.removeEventListener(r, e, t);
        };
      }
    },
    [r, o, capture, passive, once],
  );
}
let o = {},
  i = {},
  a = () =>
    globalThis.localStorage
      ? globalThis.localStorage
      : "u" > typeof globalThis && globalThis.localStorage
        ? globalThis.localStorage
        : typeof window !== "undefined" && window.localStorage
          ? window.localStorage
          : "u" > typeof localStorage
            ? localStorage
            : null;
const LocalState = (e) =>
  ((e, u = a()) => {
    if (u) {
      let a = {
        get(e, t) {
          let r = u.getItem(e),
            n = "function" == typeof t ? t() : t;
          return "null" === r && void 0 === t
            ? null
            : null === r || "null" === r || void 0 === r
              ? n
              : ((e, t) => {
                  try {
                    return JSON.parse(e);
                  } catch (error) {
                    return t;
                  }
                })(r, n);
        },
        set(e, t) {
          u.setItem(e, JSON.stringify(t));
        },
      };
      return (u) =>
        ((e, r, { get, set }) => {
          let u = React.useRef(null),
            [s, l] = React.useState(() => get(r, e)),
            c = React.useRef([]);
          useEventListener("storage", ({ key, newValue }) => {
            if (key === r) {
              let r;
              try {
                r = JSON.parse(newValue);
              } catch (error) {
                console.error("usePersistedState failed to parse", key, error);
                r = e;
              }
              s !== r && l(r);
            }
          });
          React.useEffect(() => {
            o[r] ||
              (o[r] = {
                callbacks: [],
                value: s,
              });
            o[r].callbacks.push(l);
            u.current = {
              deregister() {
                let callbacks = o[r].callbacks,
                  t = callbacks.indexOf(l);
                t > -1 && callbacks.splice(t, 1);
              },
              emit(e) {
                if (o[r].value !== e) {
                  o[r].value = e;
                  o[r].callbacks.forEach((t) => {
                    l !== t &&
                      setTimeout(() => {
                        t(e);
                      }, 0);
                  });
                }
              },
            };
            return () => {
              if (c.current.length > 0) {
                console.warn(
                  "usePersistedState is unmounting with pending updates, flushing to storage",
                );
                let t = get(r, e);
                for (let e of c.current) t = e(t);
                set(r, t);
                u.current.emit(t);
              }
              u.current.deregister();
            };
          }, [r]);
          return [
            s,
            React.useCallback(
              (t) => {
                {
                  let e = new Event("local-storage");
                  e.key = r;
                  window.dispatchEvent(e);
                }
                if ("function" == typeof t) {
                  c.current.push(t);
                  l((n) => {
                    try {
                      let o = t(n);
                      if (null === o && void 0 !== e) {
                        null !== e &&
                          console.warn(
                            `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${r} is now set to:`,
                            e,
                          );
                        o = e;
                      }
                      set(r, o);
                      u.current.emit(o);
                      return o;
                    } finally {
                      let e = c.current.findIndex((e) => e === t);
                      -1 !== e && c.current.splice(e, 1);
                    }
                  });
                } else {
                  let n = t;
                  if (null === n && void 0 !== e) {
                    null !== e &&
                      console.warn(
                        `[usePersistedState Note] A persisted state with null value will be set to the default non-null value. ${r} is now set to:`,
                        e,
                      );
                    n = e;
                  }
                  set(r, n);
                  l(n);
                  u.current.emit(n);
                }
              },
              [e, set, r],
            ),
          ];
        })(
          ((e, t) => {
            if (!(e in i)) {
              i[e] = t;
              return t;
            }
            {
              if (t === i[e]) return t;
              let n = (0, FastJsonStableStringify.default)(t),
                o = (0, FastJsonStableStringify.default)(i[e]);
              return n === o
                ? i[e]
                : (console.error(
                    `⚠️ createPersistedState: inconsistant initialState provided for key ${e} (changed from ${o} to ${n}). This can lead to unexpected behavior. usePersistedState should always be created with the same initialState for the same key.`,
                  ),
                  t);
            }
          })(e, u),
          e,
          a,
        );
    }
    return React.useState;
  })("TM_" + e);
LocalStateApi = {
  f: LocalState,
};
export { LocalStateApi };
export { useEventListener };
export { LocalState };
