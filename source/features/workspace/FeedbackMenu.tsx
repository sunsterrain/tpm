import { useState } from "react";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { FeedbackIcon } from "../../shared/icons/FeedbackIcon.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { TextLink } from "../../shared/ui/TextLink.tsx";

export function FeedbackMenu({ link = "mailto:feedback@typingmind.com" }: { link?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <GlassMenuButton
        icon={<FeedbackIcon className="h-4 w-4" aria-hidden="true" />}
        data-element-id="send-feedback-button"
        onClick={() => setIsOpen(true)}
        type="button"
        gap="2"
      >
        <Trans id="PDCXEl" /* Support & Feedback */ />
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
