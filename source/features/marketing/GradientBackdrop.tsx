import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Text } from "../../shared/ui/Text.tsx";
import { BackdropLogo, TestimonialAuthor, TestimonialColumn } from "./GradientBackdropElements.tsx";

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
