import { useRouter } from "next/router";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { ShareChatLink } from "./ShareChatLink.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.jsx";

export function ShareChatDialog({
  chatID,
  onOpenManageSharedLinks,
  open,
  setOpen,
}) {
  const router = useRouter();
  return (
    <AppDialog
      data-element-id="share-chat-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      wide={true}
    >
      <ShareChatLink
        onPrint={() => {
          setOpen(false);
          router.push("/share-pdf?id=" + chatID);
        }}
        chatID={chatID}
        onOpenManageSharedLinks={() => {
          setOpen(false);
          onOpenManageSharedLinks();
        }}
        showManageSharedLinks={!!onOpenManageSharedLinks}
      />
      <Stack my="2" textAlign="center">
        <Button
          data-element-id="share-chat-close-button"
          onClick={() => setOpen(false)}
          variant="link"
          disabledTone="gray"
        >
          <Trans id="yz7wBu" /* Close */ />
        </Button>
      </Stack>
    </AppDialog>
  );
}
