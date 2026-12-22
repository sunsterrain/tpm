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
        <Button
          data-element-id="remind-unsynced-chats-review-button"
          onClick={onReview}
          variant="primary"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="2"
          focusRing
          transition="colors"
          scale="xs"
          padding="mini"
          cursor="default"
          className="ms-auto flex-shrink-0"
        >
          <span>
            <Trans id="qIFm9t" />
          </span>
        </Button>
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
