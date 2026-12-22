import * as React from "react";
import { GlassMenuButton } from "../../components/ui/GlassMenuButton.jsx";
import { FeedbackIcon, AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function SendFeedbackButtonView({
  link: link2 = "mailto:feedback@typingmind.com",
}) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <div>
      <GlassMenuButton
        data-element-id="send-feedback-button"
        onClick={() => setIsOpen(true)}
        type="button"
        gap="2"
      >
        <FeedbackIcon className="h-4 w-4" aria-hidden="true" />
        <span>
          <Trans id="PDCXEl" />
        </span>
      </GlassMenuButton>
      <AppDialog
        data-element-id="feedback-dialog"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <Stack textAlign="center">
          <DialogHeading>
            <Trans id="PDCXEl" />
          </DialogHeading>
          <Paragraph my="4">
            <Trans id="OZbbiL" />
          </Paragraph>
          <Paragraph my="4">
            <TextLink
              data-element-id="feedback-link"
              href={link2}
              variant="linkPlain"
              target="_blank"
              rel="noreferrer noopener"
            >
              {link2.startsWith("mailto:") ? link2.slice(7) : link2}
            </TextLink>
          </Paragraph>
        </Stack>
      </AppDialog>
    </div>
  );
}
