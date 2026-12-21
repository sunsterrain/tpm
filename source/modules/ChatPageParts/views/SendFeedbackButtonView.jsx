import * as React from "react";
import { SidebarMenuButton } from "../../components/buttons/MenuButtons.jsx";
import { FeedbackIcon, AppDialog } from "../../Dialog.jsx";
import { Trans } from "@lingui/react";
import { CenteredSubheading } from "../../components/text/Headings.jsx";
import { FeedbackLink } from "../../components/links/FeedbackLink.jsx";
export function SendFeedbackButtonView({
  link: link2 = "mailto:feedback@typingmind.com",
}) {
  let [isOpen, setIsOpen] = React.useState(false);
  return (
    <div>
      <SidebarMenuButton
        data-element-id="send-feedback-button"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <FeedbackIcon className="h-4 w-4" aria-hidden="true" />
        <span>
          <Trans id="PDCXEl" />
        </span>
      </SidebarMenuButton>
      <AppDialog
        data-element-id="feedback-dialog"
        open={isOpen}
        setOpen={setIsOpen}
      >
        <div className="text-center">
          <CenteredSubheading>
            <Trans id="PDCXEl" />
          </CenteredSubheading>
          <p className="my-4">
            <Trans id="OZbbiL" />
          </p>
          <p className="my-4">
            <FeedbackLink
              href={link2}
              target="_blank"
              rel="noreferrer noopener"
            >
              {link2.startsWith("mailto:") ? link2.slice(7) : link2}
            </FeedbackLink>
          </p>
        </div>
      </AppDialog>
    </div>
  );
}
