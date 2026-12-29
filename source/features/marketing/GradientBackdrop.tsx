import type { ComponentProps } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

function TestimonialColumn({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col items-center gap-6 relative rounded-3xl mx-auto overflow-hidden cursor-default max-w-4xl ${className ?? ""}`}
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
      className={`p-7 ${joinClassNames("@[1000px]:px-20 @[1000px]:py-16", className) ?? ""}`}
    >
      <blockquote className="text-slate-900 text-lg sm:text-2xl">
        {"❝This is the best ChatGPT client and "}
        <b>I tested so many!</b>
        {" So much better than the OpenAI user interface.❞"}
      </blockquote>
      <div className="flex items-center justify-center gap-3">
        <div className="w-9 sm:w-12 rounded-full overflow-hidden flex-shrink-0 aspect-square">
          <img decoding="async" src="/assets/landing-page/mirel-vasile.webp" alt={alt} />
        </div>
        <div className="flex flex-col text-sm sm:text-base text-start text-slate-900">
          <b>{alt}</b>
          <span className="text-xs sm:text-base">Co-founder Nextasee and Anticipal</span>
        </div>
      </div>
    </TestimonialColumn>
  );
}
