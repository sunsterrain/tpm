import * as React from "react";
import { handleIsQueuedIsReady } from "./handleIsQueuedIsReady.jsx";
import {
  LOGIN_EVENT_TOKEN_CHANGED,
  LOGIN_EVENT_REQUEST,
} from "../CloudLoginForm.jsx";
export function handleIsReadyIsBusy({ isReady, isBusy, send }) {
  let [n, r] = React.useState(!1),
    i = React.useRef(!1),
    a = (e) => {
      i.current = e;
      r(e);
    },
    d = React.useEffectEvent((n) => {
      let r = handleIsQueuedIsReady({
        isQueued: i.current,
        isReady,
        isBusy,
        event: n,
      });
      a(r.isQueued);
      r.shouldSend && send();
    });
  React.useEffect(() => {
    d(LOGIN_EVENT_TOKEN_CHANGED);
  }, [isReady]);
  return {
    isQueued: n,
    requestSend: () => {
      let n = handleIsQueuedIsReady({
        isQueued: i.current,
        isReady,
        isBusy,
        event: LOGIN_EVENT_REQUEST,
      });
      a(n.isQueued);
      n.shouldSend && send();
    },
    cancelQueuedSend: React.useCallback(() => {
      i.current = !1;
      r(!1);
    }, []),
  };
}
