import { useState } from "react";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { FeedbackIcon } from "../../shared/icons/FeedbackIcon.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { TextLink } from "../../shared/ui/TextLink.jsx";

export function FeedbackMenu({ link = "mailto:feedback@typingmind.com" }) {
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
      <AppDialog data-element-id="feedback-dialog" open={isOpen} setOpen={setIsOpen}>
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
