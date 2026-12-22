import {
  LOGIN_EVENT_REQUEST,
  LOGIN_EVENT_TOKEN_CHANGED,
} from "../CloudLoginForm.jsx";
function reduceQueuedSend({ isQueued, isReady, isBusy, event }) {
  return event === "cancel"
    ? {
        isQueued: false,
        shouldSend: false,
      }
    : event === LOGIN_EVENT_REQUEST
      ? isQueued || isBusy
        ? {
            isQueued,
            shouldSend: false,
          }
        : isReady
          ? {
              isQueued: false,
              shouldSend: true,
            }
          : {
              isQueued: true,
              shouldSend: false,
            }
      : event === LOGIN_EVENT_TOKEN_CHANGED && isQueued && isReady && !isBusy
        ? {
            isQueued: false,
            shouldSend: true,
          }
        : {
            isQueued,
            shouldSend: false,
          };
}
export { reduceQueuedSend };
