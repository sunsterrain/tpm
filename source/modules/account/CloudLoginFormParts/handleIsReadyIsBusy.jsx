import * as React from "react";
import { handleIsQueuedIsReady } from "./handleIsQueuedIsReady.jsx";
import {
  LOGIN_EVENT_TOKEN_CHANGED,
  LOGIN_EVENT_REQUEST,
} from "../CloudLoginForm.jsx";
export function handleIsReadyIsBusy({ isReady, isBusy, send }) {
  let [state, setState] = React.useState(!1),
    ref = React.useRef(!1),
    callback = (state2) => {
      ref.current = state2;
      setState(state2);
    },
    callback2 = React.useEffectEvent((value) => {
      let handleIsQueuedIsReadyResult = handleIsQueuedIsReady({
        isQueued: ref.current,
        isReady,
        isBusy,
        event: value,
      });
      callback(handleIsQueuedIsReadyResult.isQueued);
      handleIsQueuedIsReadyResult.shouldSend && send();
    });
  React.useEffect(() => {
    callback2(LOGIN_EVENT_TOKEN_CHANGED);
  }, [isReady]);
  return {
    isQueued: state,
    requestSend: () => {
      let handleIsQueuedIsReadyResult = handleIsQueuedIsReady({
        isQueued: ref.current,
        isReady,
        isBusy,
        event: LOGIN_EVENT_REQUEST,
      });
      callback(handleIsQueuedIsReadyResult.isQueued);
      handleIsQueuedIsReadyResult.shouldSend && send();
    },
    cancelQueuedSend: React.useCallback(() => {
      ref.current = !1;
      setState(!1);
    }, []),
  };
}
