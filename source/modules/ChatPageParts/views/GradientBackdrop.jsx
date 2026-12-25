import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { Text } from "../../components/ui/Text.jsx";
const alt = "Mirel Vasile";
export function GradientBackdrop({ className }) {
  return (
    <Column
      style={{
        backgroundImage:
          "linear-gradient(239deg,rgba(50,197,255,.08),rgba(224,32,32,.07) 50%,rgba(247,181,0,.07))",
      }}
      align="center"
      gap="6"
      position="relative"
      rounded="3xl"
      mx="auto"
      overflow="hidden"
      cursor="default"
      maxWidth="4xl"
      className={joinClassNames(
        "p-7 @[1000px]:px-20 @[1000px]:py-16",
        className,
      )}
    >
      <blockquote className="text-lg sm:text-2xl text-slate-900">
        {"❝This is the best ChatGPT client and "}
        <b>I tested so many!</b>
        {" So much better than the OpenAI user interface.❞"}
      </blockquote>
      <CenteredRow gap="3">
        <Stack
          w="9"
          className="sm:w-12"
          rounded="full"
          overflow="hidden"
          shrinkNone
          squareAspect
        >
          <img
            decoding="async"
            src="/assets/landing-page/mirel-vasile.webp"
            alt={alt}
          />
        </Stack>
        <Column
          textSize="sm"
          className="sm:text-base"
          textAlign="start"
          extraClassName="text-slate-900"
        >
          <b>{alt}</b>
          <Text scale="xs" className="sm:text-base">
            Co-founder Nextasee and Anticipal
          </Text>
        </Column>
      </CenteredRow>
    </Column>
  );
}
