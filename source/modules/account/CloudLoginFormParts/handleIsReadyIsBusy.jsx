import {
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from "react";
import { reduceQueuedSend } from "./handleIsQueuedIsReady.jsx";
import {
  LOGIN_EVENT_TOKEN_CHANGED,
  LOGIN_EVENT_REQUEST,
} from "../CloudLoginForm.jsx";
function useQueuedSend({ isReady, isBusy, send }) {
  const [isQueued, setIsQueued] = useState(false);
  const ref = useRef(false);
  const updateFlag = (isQueued) => {
    ref.current = isQueued;
    setIsQueued(isQueued);
  };
  const handleUpdateFlag = useEffectEvent((event) => {
    const handleIsQueuedIsReadyResult = reduceQueuedSend({
      isQueued: ref.current,
      isReady,
      isBusy,
      event,
    });
    updateFlag(handleIsQueuedIsReadyResult.isQueued);
    if (handleIsQueuedIsReadyResult.shouldSend) {
      send();
    }
  });
  useEffect(() => {
    handleUpdateFlag(LOGIN_EVENT_TOKEN_CHANGED);
  }, [isReady]);
  return {
    isQueued,
    requestSend: () => {
      const handleIsQueuedIsReadyResult = reduceQueuedSend({
        isQueued: ref.current,
        isReady,
        isBusy,
        event: LOGIN_EVENT_REQUEST,
      });
      updateFlag(handleIsQueuedIsReadyResult.isQueued);
      if (handleIsQueuedIsReadyResult.shouldSend) {
        send();
      }
    },
    cancelQueuedSend: useCallback(() => {
      ref.current = false;
      setIsQueued(false);
    }, []),
  };
}
export { useQueuedSend };
