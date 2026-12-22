import * as NextRouter from "next/router";
import { AppDialog } from "../../Dialog.jsx";
import { ShareChatLink } from "../ShareChatLink.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
export function ShareChatDialogView({
  chatID,
  onOpenManageSharedLinks,
  open,
  setOpen,
}) {
  let items = (0, NextRouter.useRouter)();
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
          items.push("/share-pdf?id=" + chatID);
        }}
        chatID={chatID}
        onOpenManageSharedLinks={() => {
          setOpen(false);
          onOpenManageSharedLinks();
        }}
        showManageSharedLinks={!!onOpenManageSharedLinks}
      />
      <Stack my="2" textAlign="center">
        <button
          data-element-id="share-chat-close-button"
          onClick={() => setOpen(false)}
          className="text-blue-500 hover:underline disabled:text-gray-500"
        >
          <Trans id="yz7wBu" />
        </button>
      </Stack>
    </AppDialog>
  );
}
