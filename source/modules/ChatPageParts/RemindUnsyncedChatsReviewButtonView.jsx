import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useLastRemindedUnsyncedChats } from "../ChatPage.jsx";
import { useSession } from "../Session.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import { WrappingRow2 } from "../components/layout/Row.jsx";
import { RemindUnsyncedChatsReviewButton } from "../components/buttons/RemindUnsyncedChatsReviewButton.jsx";
import { RemindUnsyncedChatsDismissButton } from "../components/buttons/RemindUnsyncedChatsDismissButton.jsx";
export function RemindUnsyncedChatsReviewButtonView({
  cloudTokenPayload,
  onReview,
}) {
  let { syncDetails } = useSession(),
    [lastRemindedUnsyncedChats, setLastRemindedUnsyncedChats] =
      useLastRemindedUnsyncedChats(0),
    [flag, setFlag] = React.useState(false);
  React.useEffect(() => {
    Date.now() - (lastRemindedUnsyncedChats || 0) > 6048e5
      ? setFlag(true)
      : setFlag(false);
  }, [lastRemindedUnsyncedChats]);
  return cloudTokenPayload?.user &&
    syncDetails?.unsyncedChats?.length &&
    flag ? (
    <div className="p-2 text-xs ">
      <WrappingRow2>
        <span>⚠️</span>
        <p className="text-orange-500 min-w-0 flex-1">
          <Trans
            id="vu7M43"
            values={{
              0: syncDetails.unsyncedChats.length,
            }}
          />{" "}
        </p>
        <RemindUnsyncedChatsReviewButton onClick={onReview}>
          <span>
            <Trans id="qIFm9t" />
          </span>
        </RemindUnsyncedChatsReviewButton>
        <RemindUnsyncedChatsDismissButton
          onClick={() => {
            setLastRemindedUnsyncedChats(Date.now());
          }}
        >
          <CloseIcon className="w-4 h-4" />
        </RemindUnsyncedChatsDismissButton>
      </WrappingRow2>
    </div>
  ) : null;
}
