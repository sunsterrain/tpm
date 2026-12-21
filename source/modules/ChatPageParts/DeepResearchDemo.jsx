import * as React from "react";
import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
export const DeepResearchDemo = () => {
  let [e, t] = React.useState(new Set()),
    [s, a] = React.useState(0);
  React.useEffect(() => {
    let e = setInterval(() => {
      a((e) => {
        let s = e + 1;
        return s <= 8
          ? (t((e) => new Set([...e, s])), s)
          : (t(new Set()),
            setTimeout(() => {
              a(1);
              t(new Set([1]));
            }, 5),
            8);
      });
    }, 800);
    return () => clearInterval(e);
  }, []);
  let n = (t, s) =>
    joinClassNames(
      s,
      e.has(t)
        ? "visible max-h-20 translate-y-0 transition-all duration-500"
        : "invisible max-h-0 translate-y-2 overflow-hidden",
    );
  return (
    <div className="cursor-default w-full h-full p-6 flex flex-col gap-3 justify-center">
      <span className={n(1, "flex items-center gap-2 text-sm text-slate-600")}>
        <span className="block w-7 h-7 rounded-full overflow-hidden">
          <SpriteImage
            src="/assets/ai-characters/casey.webp"
            className="block w-full h-full"
          />
        </span>
        <span className="text-start flex leading-none font-medium px-2.5 py-1.5 bg-blue-600 text-white rounded-full text-xs">
          <Trans id="nAjhKM" />
        </span>
      </span>
      <span className={n(2, "flex items-center gap-1")}>
        <span className="w-6 h-6 block">
          <img
            loading="lazy"
            decoding="async"
            src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
          />
        </span>
        <span className="text-xs font-medium text-slate-600">
          <Trans id="KwCGoz" />
        </span>
      </span>
      <span className="text-start text-xs flex flex-col gap-2 text-slate-600">
        <span className={n(3, "flex items-center gap-2")}>
          <span className="w-6 h-6 block">
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/openrouterai.png"
            />
          </span>
          <span className="flex items-center gap-1">
            <span className="w-5 h-5 block bg-slate-900/10 p-0.5 rounded-md">
              <img
                loading="lazy"
                decoding="async"
                src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
              />
            </span>
            <span className="font-medium">
              <Trans
                id="K3cvT9"
                components={{
                  0: (
                    <span className="animate-pulse font-normal text-slate-500" />
                  ),
                }}
              />
            </span>
          </span>
        </span>
        <span className={n(4, "ms-8")}>
          <Trans id="lPYh4j" />
        </span>
        <span className={n(5, "ms-8")}>...</span>
        <span className={n(6, "ms-8 flex items-center gap-1")}>
          <span className="w-5 h-5 block bg-slate-900/10 p-0.5 rounded-md">
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </span>
          <span className="font-medium">
            <Trans
              id="gCotps"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </span>
        </span>
        <span className={n(7, "ms-8 flex items-center gap-1")}>
          <span className="w-5 h-5 block bg-slate-900/10 p-0.5 rounded-md">
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </span>
          <span className="font-medium">
            <Trans
              id="6oy2tQ"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </span>
        </span>
        <span className={n(8, "ms-8 flex items-center gap-1")}>
          <span className="w-5 h-5 block bg-slate-900/10 p-0.5 rounded-md">
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </span>
          <span className="font-medium">
            <Trans
              id="K3cvT9"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </span>
        </span>
      </span>
    </div>
  );
};
