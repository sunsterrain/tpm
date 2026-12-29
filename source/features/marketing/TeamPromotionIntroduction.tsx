import type { ComponentProps } from "react";

import { teamHighlights } from "./teamHighlights.tsx";
import { useLingui } from "@lingui/react";

export function TeamPromotionIntroduction({
  inApp,
  activeItem,
}: {
  inApp: boolean;
  activeItem: any;
}) {
  const { _: translate } = useLingui();
  return (
    <div className="w-full px-4 sm:px-6 relative">
      <div
        className={`relative mx-auto ${inApp ? "sm:w-3/4" : ""} ${inApp ? "" : "max-w-[58rem]"}`}
      >
        <div className="p-1.5 rounded-xl md:p-2.5 border shadow-xl md:rounded-3xl bg-white/30 backdrop-blur border-white">
          <TeamBrowserBar>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center gap-1 ms-0.5 text-gray-400/70">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="flex items-center gap-2.5 ms-0.5 text-gray-300/70">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="flex flex-1 justify-center">
              <AiCompanyComRow>
                <svg
                  className="w-2.5 h-2.5 text-gray-400/80 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 118 0v4" />
                </svg>
                <span className="font-normal text-gray-600">ai.company.com</span>
              </AiCompanyComRow>
            </div>
          </TeamBrowserBar>
          <div
            className="w-full relative rounded-lg overflow-hidden rounded-b-lg md:rounded-b-2xl md:rounded-t-none md:rounded-2xl"
            style={{
              aspectRatio: "3160 / 1496",
            }}
          >
            {teamHighlights.map((item) => (
              <img
                loading="lazy"
                decoding="async"
                width="3160"
                height="1496"
                alt={translate("The comprehensive AI chat solution for teams")}
                src={`/assets/landing-page/${item.image}`}
                className={`w-full absolute h-full inset-0 transition-opacity duration-300 object-cover ${item.name === activeItem!.name ? "opacity-100" : "opacity-0"}`}
                key={item.name}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamBrowserBar(props: ComponentProps<"div">) {
  return (
    <div
      className="hidden md:flex items-center gap-2.5 px-3.5 py-1.5 border-b border-gray-100 bg-gray-50/80 backdrop-blur-xl rounded-t-2xl"
      {...props}
    />
  );
}

function AiCompanyComRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center gap-1.5 rounded-md text-xs px-3 py-0.5 border text-gray-500 bg-white/70 backdrop-blur min-w-[220px] border-gray-200/60"
      {...props}
    />
  );
}
