import * as React from "react";
import { handleIsQueuedIsReady } from "./handleIsQueuedIsReady.jsx";
import { v, y } from "../CloudLoginForm.jsx";
export function handleIsReadyIsBusy({
  isReady,
  isBusy,
  send
}) {
  let [n, r] = (0, React.useState)(!1),
    i = (0, React.useRef)(!1),
    a = e => {
      i.current = e, r(e);
    },
    d = (0, React.useEffectEvent)(n => {
      let r = handleIsQueuedIsReady({
        isQueued: i.current,
        isReady,
        isBusy,
        event: n
      });
      a(r.isQueued), r.shouldSend && send();
    });
  return (0, React.useEffect)(() => {
    d(v);
  }, [isReady]), {
    isQueued: n,
    requestSend: () => {
      let n = handleIsQueuedIsReady({
        isQueued: i.current,
        isReady,
        isBusy,
        event: y
      });
      a(n.isQueued), n.shouldSend && send();
    },
    cancelQueuedSend: (0, React.useCallback)(() => {
      i.current = !1, r(!1);
    }, [])
  };
}
