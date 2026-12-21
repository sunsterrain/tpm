import { Trans } from "@lingui/react";
export let ChatPageView2 = () => (
  <div className="w-full h-full p-6 flex flex-col gap-3 items-center justify-center">
    <span className="bg-slate-900 text-white px-2.5 py-1.5 rounded-full text-xs font-medium">
      <Trans id="fcu9l_" />
    </span>
    <span className="text-xs text-slate-600">
      <Trans id="NXJNUg" />
    </span>
    <span className="flex flex-col gap-2 w-full">
      <span className="w-full h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-2/3 h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-3/4 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-full h-2.5 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500" />
      <span className="w-1/2 h-2.5 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500" />
    </span>
  </div>
);
