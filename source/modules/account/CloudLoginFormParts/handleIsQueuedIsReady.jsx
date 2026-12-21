import {
  LOGIN_EVENT_REQUEST,
  LOGIN_EVENT_TOKEN_CHANGED,
} from "../CloudLoginForm.jsx";
export function handleIsQueuedIsReady({ isQueued, isReady, isBusy, event }) {
  return "cancel" === event
    ? {
        isQueued: !1,
        shouldSend: !1,
      }
    : event === LOGIN_EVENT_REQUEST
      ? isQueued || isBusy
        ? {
            isQueued,
            shouldSend: !1,
          }
        : isReady
          ? {
              isQueued: !1,
              shouldSend: !0,
            }
          : {
              isQueued: !0,
              shouldSend: !1,
            }
      : event === LOGIN_EVENT_TOKEN_CHANGED && isQueued && isReady && !isBusy
        ? {
            isQueued: !1,
            shouldSend: !0,
          }
        : {
            isQueued,
            shouldSend: !1,
          };
}
