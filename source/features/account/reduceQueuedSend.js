import {
  LOGIN_EVENT_REQUEST,
  LOGIN_EVENT_TOKEN_CHANGED,
} from "../authentication/cloudLoginFormConstants.js";

export function reduceQueuedSend({ isQueued, isReady, isBusy, event }) {
  if (event === "cancel") {
    return {
      isQueued: false,
      shouldSend: false,
    };
  }
  if (event === LOGIN_EVENT_REQUEST) {
    if (isQueued || isBusy) {
      return {
        isQueued,
        shouldSend: false,
      };
    }
    if (isReady) {
      return {
        isQueued: false,
        shouldSend: true,
      };
    }
    return {
      isQueued: true,
      shouldSend: false,
    };
  }
  if (event === LOGIN_EVENT_TOKEN_CHANGED && isQueued && isReady && !isBusy) {
    return {
      isQueued: false,
      shouldSend: true,
    };
  }
  return {
    isQueued,
    shouldSend: false,
  };
}
