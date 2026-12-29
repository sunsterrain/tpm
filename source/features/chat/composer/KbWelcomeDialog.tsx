import { AppDialog } from "../../../shared/ui/Dialog.tsx";

import { Trans } from "@lingui/react";

import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { CenteredDialogText } from "../../../shared/ui/layout/CenteredDialogText.tsx";
import type { Dispatch, SetStateAction } from "react";

interface KbWelcomeDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onGotoKBClicked: () => void;
}

export function KbWelcomeDialog({ open, setOpen, onGotoKBClicked }: KbWelcomeDialogProps) {
  return (
    <AppDialog
      data-element-id="kb-welcome-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      size="lg"
    >
      <h2 className="text-center text-xl font-semibold mb-4">
        <Trans id="Search Knowledge Base" />
      </h2>
      <img
        src="/assets/search-kb-demo-light.png"
        className="w-full aspect-[1623/690] dark:hidden"
      />
      <img
        src="/assets/search-kb-demo-dark.png"
        className="w-full hidden aspect-[1623/690] dark:block"
      />
      <CenteredDialogText>
        <div className="my-4 text-gray-500 space-y-2">
          <div>
            <Trans id="Upload or connect your data. AI agents can lookup documents from your knowledge base when it needs more information to answer questions." />
          </div>
        </div>
        <ThemedButton
          data-element-id="kb-welcome-open-kb-button"
          onClick={() => {
            setOpen(false);
            onGotoKBClicked();
          }}
        >
          →
          <span>
            <Trans id="Set up Knowledge Base now" />
          </span>
        </ThemedButton>
      </CenteredDialogText>
    </AppDialog>
  );
}
