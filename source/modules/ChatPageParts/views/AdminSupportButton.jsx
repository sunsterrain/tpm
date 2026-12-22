import { useState } from "react";
import { GlassMenuButton } from "../../components/ui/GlassMenuButton.jsx";
import { HelpCircleIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { Trans } from "@lingui/react";
import { AppDialog } from "../../Dialog.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";
export function AdminSupportButton({ link, compact }) {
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
        max={true}
      >
        <DialogHeading scale="xl2" mb="10" weight="bold">
          <Trans id="GNJ1kd" /* Help & Support */ />
        </DialogHeading>
        <iframe
          src={link}
          style={{
            height: 600,
          }}
          className="w-full"
        />
      </AppDialog>
    </div>
  );
}
