import { Trans } from "@lingui/react";
import { InstallDesktopIcon } from "../../shared/icons/InstallDesktopIcon.tsx";
import { InfoCircleSolidIcon } from "../../shared/icons/libraryIcons.ts";
import { GlassMenuButton } from "../../shared/ui/GlassMenuButton.tsx";

import { AdminSupportMenu } from "../organization/AdminSupportMenu.tsx";
import { FeedbackMenu } from "../workspace/FeedbackMenu.tsx";
import { UserPanelLink } from "./ui/UserPanelLink.tsx";
import type { HostConfig } from "../../shared/types";
import type { MouseEventHandler } from "react";

interface UserPanelHelpLinksProps {
  hostConfig: HostConfig;
  hasLicense: boolean;
  onOpenSupport: MouseEventHandler<HTMLButtonElement>;
}

// Help, app download and the Teams link on typingmind.com; a hosted workspace shows its own support
// or feedback menu instead.
export function UserPanelHelpLinks({
  hostConfig,
  hasLicense,
  onOpenSupport,
}: UserPanelHelpLinksProps) {
  if (hostConfig.hosted) {
    const links = hostConfig?.links;
    if (links?.supportIframeURL) return <AdminSupportMenu link={links.supportIframeURL} />;
    return links?.feedback ? <FeedbackMenu link={links.feedback} /> : null;
  }
  if (hostConfig.managed) return null;
  return (
    <>
      <div className="flex items-center gap-2">
        <GlassMenuButton
          icon={<InfoCircleSolidIcon className="h-4 w-4 text-gray-300 shrink-0" />}
          data-element-id="user-panel-support-button"
          onClick={onOpenSupport}
          className="gap-2"
        >
          {hasLicense ? <Trans id={"Help & Info"} /> : <Trans id={"Help & Information"} />}
        </GlassMenuButton>
        {hasLicense && (
          <UserPanelLink data-element-id="user-panel-apps-link" href="/apps" target="_blank">
            <InstallDesktopIcon className="h-4 w-4 text-gray-300 shrink-0" />
            <Trans id="Download app" />
          </UserPanelLink>
        )}
      </div>
      <div className="flex items-center gap-2">
        <UserPanelLink
          data-element-id="user-panel-teams-link"
          href="https://custom.typingmind.com?utm_source=tm_for_team"
          target="_blank"
        >
          <img src="/logo.png" className="h-4 w-4 rounded-sm" />
          <span>
            <Trans id="TypingMind for Teams" />
          </span>
        </UserPanelLink>
      </div>
    </>
  );
}
