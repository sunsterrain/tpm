import { Box } from "../../shared/ui/Box.jsx";
import { Trans } from "@lingui/react";
import { InstallDesktopIcon } from "../../shared/icons/InstallDesktopIcon.jsx";
import { InfoCircleSolidIcon } from "../../shared/icons/libraryIcons.ts";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { AdminSupportMenu } from "../organization/AdminSupportMenu.jsx";
import { FeedbackMenu } from "../workspace/FeedbackMenu.jsx";
import { UserPanelLink } from "./ui/UserPanelLink.jsx";

// Help, app download and the Teams link on typingmind.com; a hosted workspace shows its own support
// or feedback menu instead.
export function UserPanelHelpLinks({ hostConfig, hasLicense, onOpenSupport }) {
  if (hostConfig.hosted) {
    const links = hostConfig?.links;
    if (links?.supportIframeURL) return <AdminSupportMenu link={links.supportIframeURL} />;
    return links?.feedback ? <FeedbackMenu link={links.feedback} /> : null;
  }
  if (hostConfig.managed) return null;
  return (
    <>
      <Row gap="2">
        <GlassMenuButton
          icon={<InfoCircleSolidIcon className="h-4 w-4 text-gray-300 shrink-0" />}
          data-element-id="user-panel-support-button"
          onClick={onOpenSupport}
          gap="2"
        >
          {hasLicense ? (
            <Trans id="UyvU3-" /* Help & Info */ />
          ) : (
            <Trans id="kYLxGT" /* Help & Information */ />
          )}
        </GlassMenuButton>
        {hasLicense && (
          <UserPanelLink data-element-id="user-panel-apps-link" href="/apps" target="_blank">
            <InstallDesktopIcon className="h-4 w-4 text-gray-300 shrink-0" />
            <Trans id="n4vt3Q" /* Download app */ />
          </UserPanelLink>
        )}
      </Row>
      <Row gap="2">
        <UserPanelLink
          data-element-id="user-panel-teams-link"
          href="https://custom.typingmind.com?utm_source=tm_for_team"
          target="_blank"
        >
          <Box as="img" src="/logo.png" box="4" rounded="sm" />
          <span>
            <Trans id="qKkQ0P" /* TypingMind for Teams */ />
          </span>
        </UserPanelLink>
      </Row>
    </>
  );
}
