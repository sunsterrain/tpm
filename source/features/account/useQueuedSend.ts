import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { reduceQueuedSend } from "./reduceQueuedSend.ts";
import {
  LOGIN_EVENT_TOKEN_CHANGED,
  LOGIN_EVENT_REQUEST,
} from "../authentication/cloudLoginFormConstants.ts";

export function useQueuedSend({
  isReady,
  isBusy,
  send,
}: {
  isReady: boolean;
  isBusy: boolean;
  send: () => void;
}) {
  const [isQueued, setIsQueued] = useState(false);
  const isQueuedRef = useRef(false);
  const updateIsQueued = (isQueued: boolean) => {
    isQueuedRef.current = isQueued;
    setIsQueued(isQueued);
  };
  const handleUpdateFlag = useEffectEvent((event: string) => {
    const nextState = reduceQueuedSend({
      isQueued: isQueuedRef.current,
      isReady,
      isBusy,
      event,
    });
    updateIsQueued(nextState.isQueued);
    if (nextState.shouldSend) {
      send();
    }
  });
  useEffect(() => {
    handleUpdateFlag(LOGIN_EVENT_TOKEN_CHANGED);
  }, [isReady]);
  return {
    isQueued,
    requestSend: () => {
      const nextState = reduceQueuedSend({
        isQueued: isQueuedRef.current,
        isReady,
        isBusy,
        event: LOGIN_EVENT_REQUEST,
      });
      updateIsQueued(nextState.isQueued);
      if (nextState.shouldSend) {
        send();
      }
    },
    cancelQueuedSend: useCallback(() => {
      isQueuedRef.current = false;
      setIsQueued(false);
    }, []),
  };
}
