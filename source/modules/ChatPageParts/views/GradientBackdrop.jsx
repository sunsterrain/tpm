import { joinClassNames } from "../../ChatUtilities.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
let alt2 = "Mirel Vasile";
export function GradientBackdrop({ className }) {
  return (
    <div
      style={{
        backgroundImage:
          "linear-gradient(239deg,rgba(50,197,255,.08),rgba(224,32,32,.07) 50%,rgba(247,181,0,.07))",
      }}
      className={joinClassNames(
        className,
        "cursor-default flex flex-col items-center gap-6 rounded-3xl max-w-4xl mx-auto p-7 @[1000px]:px-20 @[1000px]:py-16 relative overflow-hidden",
      )}
    >
      <blockquote className="text-lg sm:text-2xl text-slate-900">
        {"❝This is the best ChatGPT client and "}
        <b>I tested so many!</b>
        {" So much better than the OpenAI user interface.❞"}
      </blockquote>
      <Stack layout="row" align="center" justify="center" gap="3">
        <div className="w-9 sm:w-12 rounded-full overflow-hidden flex-shrink-0 aspect-square">
          <img
            decoding="async"
            src="/assets/landing-page/mirel-vasile.webp"
            alt={alt2}
          />
        </div>
        <div className="text-sm sm:text-base flex flex-col text-start text-slate-900">
          <b>{alt2}</b>
          <Text as="span" scale="xs" className="sm:text-base">
            Co-founder Nextasee and Anticipal
          </Text>
        </div>
      </Stack>
    </div>
  );
}
