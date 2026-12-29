import { useState } from "react";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { FeedbackIcon } from "../../shared/icons/FeedbackIcon.tsx";
import { Trans } from "@lingui/react";

export function FeedbackMenu({ link = "mailto:feedback@typingmind.com" }: { link?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <GlassMenuButton
        icon={<FeedbackIcon className="h-4 w-4" aria-hidden="true" />}
        data-element-id="send-feedback-button"
        onClick={() => setIsOpen(true)}
        type="button"
        className="gap-2"
      >
        <Trans id={"Support & Feedback"} />
      </GlassMenuButton>
      <AppDialog data-element-id="feedback-dialog" open={isOpen} setOpen={setIsOpen}>
        <div className="text-center">
          <h2 className="text-center text-xl font-semibold">
            <Trans id={"Support & Feedback"} />
          </h2>
          <p className="my-4">
            <Trans id="All feedback, suggestions, feature requests, and bug reports are welcomed!" />
          </p>
          <p className="my-4">
            <a
              data-element-id="feedback-link"
              href={link}
              className="hover:underline text-blue-600"
              target="_blank"
              rel="noreferrer noopener"
            >
              {link.startsWith("mailto:") ? link.slice(7) : link}
            </a>
          </p>
        </div>
      </AppDialog>
    </div>
  );
}
