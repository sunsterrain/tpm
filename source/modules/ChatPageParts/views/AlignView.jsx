import { joinClassNames } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
export function AlignView({ align = "center" }) {
  return (
    <div
      className={joinClassNames(
        "flex items-center justify-center pb-6 @[377px]:pb-8 px-4 antialiased ",
        "top" === align ? "pt-8" : "pt-[calc(50svh-200px)]",
      )}
    >
      <div className="flex-col justify-start items-center gap-y-3 inline-flex">
        <div className="h-16 justify-start items-center gap-x-2 md:gap-x-4 inline-flex">
          <img
            src="/logo.png"
            alt="TypingMind"
            className="flex-col rounded-xl md:rounded-2xl w-12 h-12 md:w-16 md:h-16 justify-start items-start inline-flex object-cover"
          />
          <div className="text-3xl md:text-5xl">
            <span className="text-slate-900 font-bold font-inter leading-10 dark:text-white">
              Typing
            </span>
            <span className="text-blue-600 dark:text-blue-400 font-bold font-inter leading-10">
              Mind
            </span>
          </div>
        </div>
        <div className="text-base text-gray-500">
          <Trans id="LyDP_G" />
        </div>
      </div>
    </div>
  );
}
