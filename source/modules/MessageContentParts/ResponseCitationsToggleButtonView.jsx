import * as React from "react";
import "../MessageContent.jsx";
import { IsHttpUrl } from "../state/IsHttpUrl.jsx";
import { Trans } from "@lingui/react";
export function ResponseCitationsToggleButtonView({ citations }) {
  let [s, a] = React.useState(false);
  return (
    <details open={s} className="text-slate-900 dark:text-white mb-1 text-sm">
      <summary
        data-element-id="response-citations-toggle-button"
        onClick={(e) => {
          e.preventDefault();
          a((e) => !e);
        }}
        className="dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 cursor-pointer inline-flex px-2 py-1 rounded-md border border-slate-400 dark:border-slate-600 transition-colors gap-2 items-center justify-center"
      >
        <span>
          <Trans id="u7yVRn" />
        </span>
        <span
          className={`transition-transform transform ${s ? "rotate-0" : "-rotate-90"}`}
        >
          ▼
        </span>
      </summary>
      <div
        data-element-id="response-citations-list"
        className="mt-1 border-s-2 ps-4 pt-2 space-y-1"
      >
        {citations.map((e, n) => (
          <div className="flex items-center space-x-2" key={n}>
            <div className="text-gray-700 dark:text-gray-300">{n + 1}:</div>
            <a
              data-element-id="response-citations-link"
              data-element-key={e.url}
              href={IsHttpUrl(e.url) ? e.url : void 0}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 text-sm hover:underline hover:!text-blue-500"
            >
              {e.title}
            </a>
          </div>
        ))}
      </div>
    </details>
  );
}
