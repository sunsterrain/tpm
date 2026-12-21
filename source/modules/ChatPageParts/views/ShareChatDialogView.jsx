import * as NextRouter from "next/router";
import { AppDialog } from "../../Dialog.jsx";
import { ShareChatLink } from "../ShareChatLink.jsx";
import { ShareChatCloseButton } from "../../components/buttons/ShareChatCloseButton.jsx";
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
      <div className="my-2 text-center">
        <ShareChatCloseButton onClick={() => setOpen(false)}>
          <Trans id="yz7wBu" />
        </ShareChatCloseButton>
      </div>
    </AppDialog>
  );
}
