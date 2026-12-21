import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useLastRemindedUnsyncedChats } from "../ChatPage.jsx";
import { useSession } from "../Session.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
export function RemindUnsyncedChatsReviewButtonView({
  cloudTokenPayload,
  onReview,
}) {
  let { syncDetails } = useSession(),
    [lastRemindedUnsyncedChats, setLastRemindedUnsyncedChats] =
      useLastRemindedUnsyncedChats(0),
    [i, r] = React.useState(false);
  React.useEffect(() => {
    Date.now() - (lastRemindedUnsyncedChats || 0) > 6048e5 ? r(true) : r(false);
  }, [lastRemindedUnsyncedChats]);
  return cloudTokenPayload?.user && syncDetails?.unsyncedChats?.length && i ? (
    <div className="p-2 text-xs ">
      <div className="flex flex-wrap items-center gap-2">
        <span>⚠️</span>
        <p className="text-orange-500 min-w-0 flex-1">
          <Trans
            id="vu7M43"
            values={{
              0: syncDetails.unsyncedChats.length,
            }}
          />{" "}
        </p>
        <button
          data-element-id="remind-unsynced-chats-review-button"
          onClick={onReview}
          className="ms-auto flex-shrink-0 cursor-default inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2 transition-colors"
        >
          <span>
            <Trans id="qIFm9t" />
          </span>
        </button>
        <button
          data-element-id="remind-unsynced-chats-dismiss-button"
          onClick={() => {
            setLastRemindedUnsyncedChats(Date.now());
          }}
          className="cursor-default text-white/50 hover:text-red-500 transition-all flex items-center justify-center shrink-0"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  ) : null;
}
