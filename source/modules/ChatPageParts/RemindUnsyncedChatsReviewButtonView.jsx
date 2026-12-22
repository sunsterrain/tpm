import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useLastRemindedUnsyncedChats } from "../ChatPage.jsx";
import { useSession } from "../Session.jsx";
import { Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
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
    <Stack padding="2" textSize="xs">
      <Stack layout="wrap" align="center" gap="2">
        <span>⚠️</span>
        <Text as="p" className="text-orange-500" minZero grow>
          <Trans
            id="vu7M43"
            values={{
              0: syncDetails.unsyncedChats.length,
            }}
          />{" "}
        </Text>
        <button
          data-element-id="remind-unsynced-chats-review-button"
          onClick={onReview}
          className="ms-auto flex-shrink-0 cursor-default inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 gap-2 transition-colors"
        >
          <span>
            <Trans id="qIFm9t" />
          </span>
        </button>
        <Button
          data-element-id="remind-unsynced-chats-dismiss-button"
          onClick={() => {
            setLastRemindedUnsyncedChats(Date.now());
          }}
          cursor="default"
          className="text-white/50 hover:text-red-500"
          transition="all"
          layout="rowCenter"
          noShrink
        >
          <CloseIcon className="w-4 h-4" />
        </Button>
      </Stack>
    </Stack>
  ) : null;
}
