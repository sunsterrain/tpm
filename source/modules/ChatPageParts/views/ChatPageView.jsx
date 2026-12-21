import { MediumText } from "../../components/text/Text.jsx";
import { Trans } from "@lingui/react";
import { LandingStatusIcon } from "../LandingStatusIcon.jsx";
export let ChatPageView = () => (
  <div className="w-full h-full p-6 flex flex-col justify-center gap-3 mt-5">
    <span className="flex items-center gap-2 text-xs">
      <span className="w-6 h-6 block rounded-full overflow-hidden">
        <img
          loading="lazy"
          decoding="async"
          src="https://custom.typingmind.com/assets/models/claude.webp"
        />
      </span>
      <MediumText>
        <Trans id="mOH1Sj" />
      </MediumText>
    </span>
    <span className="ms-7 flex items-center gap-2 text-xs">
      <LandingStatusIcon />
      <span>
        <Trans id="HSYvAO" />
      </span>
    </span>
    <span className="ps-7 flex flex-col gap-2 w-full">
      <span className="w-2/3 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-3/4 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-1/2 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
    </span>
  </div>
);
