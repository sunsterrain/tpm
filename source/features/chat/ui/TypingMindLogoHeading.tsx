import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Trans } from "@lingui/react";
import { Box } from "../../../shared/ui/Box.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { TextProps } from "../../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

function LogoHeadingColumn(props: StackProps) {
  return (
    <Stack
      className="flex-col"
      justify="start"
      align="center"
      gapY="3"
      layout="inline"
      {...props}
    />
  );
}

function LogoHeadingRow(props: StackProps) {
  return (
    <Stack
      className="h-16"
      justify="start"
      align="center"
      gapX="2"
      gapXMd="4"
      layout="inline"
      {...props}
    />
  );
}

function LogoHeadingImage(props: ComponentProps<"img">) {
  return (
    <img
      className="flex-col rounded-xl md:rounded-2xl w-12 h-12 md:w-16 md:h-16 justify-start items-start inline-flex object-cover"
      {...props}
    />
  );
}

function WordmarkTyping(props: TextProps) {
  return <Text tone="strong" weight="bold" className="font-inter leading-10" {...props} />;
}

function WordmarkMind(props: TextProps) {
  return <Text tone="link" weight="bold" className="font-inter leading-10" {...props} />;
}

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
