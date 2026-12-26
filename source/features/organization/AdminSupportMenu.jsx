import { Box } from "../../shared/ui/Box.jsx";
import { useState } from "react";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.jsx";
import { HelpCircleIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";

export function AdminSupportMenu({ link, compact }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <GlassMenuButton
        data-element-id="admin-support-button"
        onClick={() => setIsOpen(true)}
        type="button"
        gap="2"
      >
        <HelpCircleIcon className="h-4 w-4" aria-hidden="true" />
        {compact ? null : (
          <span>
            <Trans id="GNJ1kd" /* Help & Support */ />
          </span>
        )}
      </GlassMenuButton>
      <AppDialog
        data-element-id="admin-support-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        size="3xl"
      >
        <DialogHeading scale="xl2" mb="10" weight="bold">
          <Trans id="GNJ1kd" /* Help & Support */ />
        </DialogHeading>
        <Box
          as="iframe"
          src={link}
          style={{
            height: 600,
          }}
          fullWidth
        />
      </AppDialog>
    </div>
  );
}
