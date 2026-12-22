import * as React from "react";
import { handleIsQueuedIsReady } from "./handleIsQueuedIsReady.jsx";
import {
  LOGIN_EVENT_TOKEN_CHANGED,
  LOGIN_EVENT_REQUEST,
} from "../CloudLoginForm.jsx";
export function handleIsReadyIsBusy({ isReady, isBusy, send }) {
  let [flag, setFlag] = React.useState(false),
    ref = React.useRef(false),
    callback = (flag2) => {
      ref.current = flag2;
      setFlag(flag2);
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
    isQueued: flag,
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
      ref.current = false;
      setFlag(false);
    }, []),
  };
}
