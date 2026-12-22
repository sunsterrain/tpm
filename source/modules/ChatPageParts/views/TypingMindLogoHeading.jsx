import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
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
      <Stack
        className="flex-col"
        justify="start"
        align="center"
        gapY="3"
        layout="inline"
      >
        <Stack
          className="h-16"
          justify="start"
          align="center"
          gapX="2"
          gapXMd="4"
          layout="inline"
        >
          <img
            src="/logo.png"
            alt="TypingMind"
            className="flex-col rounded-xl md:rounded-2xl w-12 h-12 md:w-16 md:h-16 justify-start items-start inline-flex object-cover"
          />
          <div className="text-3xl md:text-5xl">
            <Text tone="strong" weight="bold" className="font-inter leading-10">
              Typing
            </Text>
            <span className="text-blue-600 dark:text-blue-400 font-bold font-inter leading-10">
              Mind
            </span>
          </div>
        </Stack>
        <div className="text-base text-gray-500">
          <Trans id="LyDP_G" /* The best frontend for AI */ />
        </div>
      </Stack>
    </CenteredRow>
  );
}
