import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";

import { Trans } from "@lingui/react";
import { Box } from "../../components/ui/Box.jsx";
import {
  LogoHeadingColumn,
  LogoHeadingImage,
  LogoHeadingRow,
  WordmarkMind,
  WordmarkTyping,
} from "./TypingMindLogoHeadingElements.jsx";
export function TypingMindLogoHeading({ align = "center" }) {
  return (
    <CenteredRow
      pb="6"
      px="4"
      antialiased
      className={joinClassNames(
        "@[377px]:pb-8",
        align === "top" ? "pt-8" : "pt-[calc(50svh-200px)]",
      )}
    >
      <LogoHeadingColumn>
        <LogoHeadingRow>
          <LogoHeadingImage src="/logo.png" alt="TypingMind" />
          <div className="text-3xl md:text-5xl">
            <WordmarkTyping>Typing</WordmarkTyping>
            <WordmarkMind>Mind</WordmarkMind>
          </div>
        </LogoHeadingRow>
        <Box textSize="base" tone="captionGray">
          <Trans id="LyDP_G" /* The best frontend for AI */ />
        </Box>
      </LogoHeadingColumn>
    </CenteredRow>
  );
}
