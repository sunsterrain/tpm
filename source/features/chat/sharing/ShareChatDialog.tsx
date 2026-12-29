import { useRouter } from "next/router";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { ShareChatPanel } from "./ShareChatPanel.tsx";

import { Trans } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.tsx";
import type { SetStateAction } from "react";

interface ShareChatDialogProps {
  chatID: string | null;
  onOpenManageSharedLinks: (shareType?: string) => void;
  open: boolean;
  setOpen: (value: boolean | SetStateAction<boolean>) => void;
}

export function ShareChatDialog({
  chatID,
  onOpenManageSharedLinks,
  open,
  setOpen,
}: ShareChatDialogProps) {
  const router = useRouter();
  return (
    <AppDialog
      data-element-id="share-chat-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      size="lg"
    >
      <ShareChatPanel
        onPrint={() => {
          setOpen(false);
          router.push("/share-pdf?id=" + chatID);
        }}
        chatID={chatID!}
        onOpenManageSharedLinks={() => {
          setOpen(false);
          onOpenManageSharedLinks();
        }}
        showManageSharedLinks={!!onOpenManageSharedLinks}
      />
      <div className="my-2 text-center">
        <Button
          data-element-id="share-chat-close-button"
          onClick={() => setOpen(false)}
          variant="link"
          className="disabled:text-gray-500"
        >
          <Trans id="Close" />
        </Button>
      </div>
    </AppDialog>
  );
}
