import { Trans } from "@lingui/react";

import type { ComponentProps } from "react";

function LogoHeadingImage(props: ComponentProps<"img">) {
  return (
    <img
      className="flex-col rounded-xl md:rounded-2xl w-12 h-12 md:w-16 md:h-16 justify-start items-start inline-flex object-cover"
      {...props}
    />
  );
}

export function TypingMindLogoHeading({ align = "center" }: { align?: string }) {
  return (
    <div
      className={`flex items-center justify-center pb-6 px-4 antialiased @[377px]:pb-8 ${align === "top" ? "pt-8" : "pt-[calc(50svh-200px)]"}`}
    >
      <div className="flex-col justify-start items-center gap-y-3 inline-flex">
        <div className="h-16 justify-start items-center gap-x-2 md:gap-x-4 inline-flex">
          <LogoHeadingImage src="/logo.png" alt="TypingMind" />
          <div className="text-3xl md:text-5xl">
            <span className="text-slate-900 dark:text-white font-bold font-inter leading-10">
              Typing
            </span>
            <span className="text-blue-600 dark:text-blue-400 font-bold font-inter leading-10">
              Mind
            </span>
          </div>
        </div>
        <div className="text-base text-gray-500">
          <Trans id="The best frontend for AI" />
        </div>
      </div>
    </div>
  );
}
