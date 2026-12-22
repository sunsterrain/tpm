import { useState } from "react";
import { GlassMenuButton } from "../../components/ui/GlassMenuButton.jsx";
import { FeedbackIcon, AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { TextLink } from "../../components/ui/TextLink.jsx";
export function SendFeedbackButton({
  link = "mailto:feedback@typingmind.com",
}) {
  const [isOpen, setIsOpen] = useState(false);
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
          <Trans id="PDCXEl" /* Support & Feedback */ />
        </span>
      </GlassMenuButton>
      <AppDialog
        data-element-id="feedback-dialog"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <Stack textAlign="center">
          <DialogHeading>
            <Trans id="PDCXEl" /* Support & Feedback */ />
          </DialogHeading>
          <Paragraph my="4">
            <Trans
              id="OZbbiL" /* All feedback, suggestions, feature requests, and bug reports are welcomed! */
            />
          </Paragraph>
          <Paragraph my="4">
            <TextLink
              data-element-id="feedback-link"
              href={link}
              variant="linkPlain"
              target="_blank"
              rel="noreferrer noopener"
            >
              {link.startsWith("mailto:") ? link.slice(7) : link}
            </TextLink>
          </Paragraph>
        </Stack>
      </AppDialog>
    </div>
  );
}
