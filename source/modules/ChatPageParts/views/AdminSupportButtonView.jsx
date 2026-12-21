import * as React from "react";
import { Button } from "../../components/ui/Button.jsx";
import { HelpCircleIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { Trans } from "@lingui/react";
import { AppDialog } from "../../Dialog.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function AdminSupportButtonView({ link: link2, compact }) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <div>
      <Button
        data-element-id="admin-support-button"
        onClick={() => setIsOpen(true)}
        type="button"
        variant="glass"
        rounded="md"
        layout="rowStart"
        gap="2"
        fullWidth
        transition="colors"
        padding="md"
        align="start"
        cursor="default"
      >
        <HelpCircleIcon className="h-4 w-4" aria-hidden="true" />
        {compact ? null : (
          <span>
            <Trans id="GNJ1kd" />
          </span>
        )}
      </Button>
      <AppDialog
        data-element-id="admin-support-dialog"
        open={isOpen}
        setOpen={setIsOpen}
        max={true}
      >
        <Text
          as="h2"
          scale="xl2"
          weight="bold"
          layout="center"
          className="mb-10"
        >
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
