import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Trans } from "@lingui/react";
import { Box } from "../../../shared/ui/Box.tsx";
import {
  LogoHeadingColumn,
  LogoHeadingImage,
  LogoHeadingRow,
  WordmarkMind,
  WordmarkTyping,
} from "./TypingMindLogoHeadingElements.tsx";

export function TypingMindLogoHeading({ align = "center" }: { align?: string }) {
  return (
    <CenteredRow
      pb="6"
      px="4"
      antialiased
      pt={align === "top" ? "8" : "calc(50svh-200px)"}
      className="@[377px]:pb-8"
    >
      <LogoHeadingColumn>
        <LogoHeadingRow>
          <LogoHeadingImage src="/logo.png" alt="TypingMind" />
          <Box textSize="3xl" textSizeMd="5xl">
            <WordmarkTyping>Typing</WordmarkTyping>
            <WordmarkMind>Mind</WordmarkMind>
          </Box>
        </LogoHeadingRow>
        <Box textSize="base" tone="captionGray">
          <Trans id="LyDP_G" /* The best frontend for AI */ />
        </Box>
      </LogoHeadingColumn>
    </CenteredRow>
  );
}
