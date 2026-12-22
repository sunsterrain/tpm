import * as React from "react";
import { SidebarMenuButton } from "../../components/Sidebar/SidebarMenuButton.jsx";
import { HelpCircleIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { Trans } from "@lingui/react";
import { AppDialog } from "../../Dialog.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function AdminSupportButtonView({ link: link2, compact }) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <div>
      <SidebarMenuButton
        data-element-id="admin-support-button"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <HelpCircleIcon className="h-4 w-4" aria-hidden="true" />
        {compact ? null : (
          <span>
            <Trans id="GNJ1kd" />
          </span>
        )}
      </SidebarMenuButton>
      <AppDialog
        data-element-id="admin-support-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        max={true}
      >
        <Text as="h2" scale="xl2" mb="10" layout="center" weight="bold">
          <Trans id="GNJ1kd" />
        </Text>
        <iframe
          src={link2}
          style={{
            height: 600,
          }}
          className="w-full"
        />
      </AppDialog>
    </div>
  );
}
