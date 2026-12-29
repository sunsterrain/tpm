import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Text } from "../../shared/ui/Text.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function TestimonialColumn(props: StackProps) {
  return (
    <Column
      align="center"
      gap="6"
      position="relative"
      rounded="3xl"
      mx="auto"
      overflow="hidden"
      cursor="default"
      maxWidth="4xl"
      {...props}
    />
  );
}

function BackdropLogo(props: StackProps) {
  return (
    <Stack
      w="9"
      className="sm:w-12"
      rounded="full"
      overflow="hidden"
      shrinkNone
      squareAspect
      {...props}
    />
  );
}

function TestimonialAuthor(props: StackProps) {
  return (
    <Column
      textSize="sm"
      className="sm:text-base"
      textAlign="start"
      extraClassName="text-slate-900"
      {...props}
    />
  );
}

const alt = "Mirel Vasile";
export function GradientBackdrop({ className }: { className?: string }) {
  return (
    <TestimonialColumn
      style={{
        backgroundImage:
          "linear-gradient(239deg,rgba(50,197,255,.08),rgba(224,32,32,.07) 50%,rgba(247,181,0,.07))",
      }}
      padding="7"
      className={joinClassNames("@[1000px]:px-20 @[1000px]:py-16", className)}
    >
      <Text as="blockquote" tone="slateStrong" scale="lg" textSizeSm="2xl">
        {"❝This is the best ChatGPT client and "}
        <b>I tested so many!</b>
        {" So much better than the OpenAI user interface.❞"}
      </Text>
      <CenteredRow gap="3">
        <BackdropLogo>
          <img decoding="async" src="/assets/landing-page/mirel-vasile.webp" alt={alt} />
        </BackdropLogo>
        <TestimonialAuthor>
          <b>{alt}</b>
          <Text scale="xs" textSizeSm="base">
            Co-founder Nextasee and Anticipal
          </Text>
        </TestimonialAuthor>
      </CenteredRow>
    </TestimonialColumn>
  );
}
