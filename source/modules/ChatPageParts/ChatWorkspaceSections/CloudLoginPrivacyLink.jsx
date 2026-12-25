import { CloudIcon } from "../../icons/ReactIconsLargeSolidPack.jsx";
import { Trans } from "@lingui/react";
import { TextLink } from "../../components/ui/TextLink.jsx";
import { CheckedItem } from "../../components/blocks/CheckedItem.jsx";
import { Box } from "../../components/ui/Box.jsx";
import {
  TypingMindCloudColumn,
  TypingMindCloudHeading,
} from "./CloudLoginPrivacyLinkElements.jsx";
export function CloudLoginPrivacyLink() {
  return (
    <TypingMindCloudColumn>
      <TypingMindCloudHeading>
        <CloudIcon className="w-8 h-8" />
        <span>
          <Trans id="Ie5XDH" /* TypingMind Cloud */ />
        </span>
      </TypingMindCloudHeading>
      <Box from="small">
        <CheckedItem>
          <Trans id="2UeFj9" /* Backup & sync data across devices */ />
        </CheckedItem>
        <CheckedItem>
          <Trans id="bbwmyn" /* Simple license management via email */ />
        </CheckedItem>
        <CheckedItem>
          <Trans id="RQg3Qq" /* Knowledge base & embedding processing */ />
        </CheckedItem>
        <CheckedItem>
          <Trans id="sW2vKi" /* Start for free, upgrade any time */ />
        </CheckedItem>
      </Box>
      <Box textSize="xs" opacity="half">
        <TextLink
          data-element-id="cloud-login-privacy-link"
          target="_blank"
          href="/privacy"
          variant="hoverUnderline"
        >
          <Trans id="LcET2C" /* Privacy Policy */ />
        </TextLink>
        {" | "}
        <TextLink
          data-element-id="cloud-login-terms-link"
          target="_blank"
          href="/terms"
          variant="hoverUnderline"
        >
          <Trans id="xowcRf" /* Terms of Service */ />
        </TextLink>
      </Box>
    </TypingMindCloudColumn>
  );
}
