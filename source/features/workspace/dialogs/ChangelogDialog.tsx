import { AppDialog } from "../../../shared/ui/Dialog.tsx";

import { Trans } from "@lingui/react";

import type { Dispatch, SetStateAction } from "react";

interface ChangelogDialogProps {
  isChangelogOpen: boolean;
  setIsChangelogOpen: Dispatch<SetStateAction<boolean>>;
}

/** What's new in the app. */
export function ChangelogDialog({ isChangelogOpen, setIsChangelogOpen }: ChangelogDialogProps) {
  return (
    <AppDialog
      data-element-id="changelog-dialog"
      size="xl"
      open={isChangelogOpen}
      setOpen={setIsChangelogOpen}
    >
      <div className="mb-4 text-center">
        <div className="text-2xl font-semibold mb-2 text-center">
          <Trans id="Changelog" />
        </div>
        <div className="text-sm text-gray-500">
          <Trans id="New features, improvements, and bug fixes." />
        </div>
      </div>
      <div className="text-end mb-2">
        <a
          data-element-id="changelog-full-page-link"
          target="_blank"
          rel="noreferrer"
          href="https://www.typingmind.com/changelog"
          className="hover:underline text-blue-500"
        >
          <Trans id="Open Full Page →" />
        </a>
      </div>
      {isChangelogOpen ? (
        <iframe
          src="https://www.typingmind.com/changelog"
          style={{
            height: 600,
          }}
          className="w-full"
        />
      ) : null}
    </AppDialog>
  );
}
