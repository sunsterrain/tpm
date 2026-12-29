import { CloudIcon } from "../../shared/icons/libraryIcons.ts";
import { Trans } from "@lingui/react";
import { TextLink } from "../../shared/ui/TextLink.tsx";
import { CheckedItem } from "./ui/CheckedItem.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

function TypingMindCloudColumn(props: StackProps) {
  return (
    <Column
      align="center"
      justify="between"
      gap="2"
      position="relative"
      padding="8"
      gapSm="8"
      fullHeight
      tone="white"
      className="bg-gradient-to-br from-blue-700 to-blue-600"
      {...props}
    />
  );
}

function TypingMindCloudHeading(props: ComponentProps<typeof Heading>) {
  return (
    <Heading scale="xl" weight="semibold" tracking="wide" layout="rowStart" gap="2" {...props} />
  );
}

export function CloudLoginIntro() {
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
