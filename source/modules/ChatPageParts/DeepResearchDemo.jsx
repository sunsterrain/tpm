import * as React from "react";
import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { IconBadge } from "../components/surfaces/Cards.jsx";
import { MediumText } from "../components/text/Text.jsx";
export const DeepResearchDemo = () => {
  let [state, setState] = React.useState(new Set()),
    [count, setCount] = React.useState(0);
  React.useEffect(() => {
    let setIntervalResult = setInterval(() => {
      setCount((previousCount) => {
        let amount = previousCount + 1;
        return amount <= 8
          ? (setState((previousState) => new Set([...previousState, amount])),
            amount)
          : (setState(new Set()),
            setTimeout(() => {
              setCount(1);
              setState(new Set([1]));
            }, 5),
            8);
      });
    }, 800);
    return () => clearInterval(setIntervalResult);
  }, []);
  let callback = (value, value2) =>
    joinClassNames(
      value2,
      state.has(value)
        ? "visible max-h-20 translate-y-0 transition-all duration-500"
        : "invisible max-h-0 translate-y-2 overflow-hidden",
    );
  return (
    <div className="cursor-default w-full h-full p-6 flex flex-col gap-3 justify-center">
      <span
        className={callback(
          1,
          "flex items-center gap-2 text-sm text-slate-600",
        )}
      >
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
      <span className={callback(2, "flex items-center gap-1")}>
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
        <span className={callback(3, "flex items-center gap-2")}>
          <span className="w-6 h-6 block">
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/openrouterai.png"
            />
          </span>
          <span className="flex items-center gap-1">
            <IconBadge>
              <img
                loading="lazy"
                decoding="async"
                src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
              />
            </IconBadge>
            <MediumText>
              <Trans
                id="K3cvT9"
                components={{
                  0: (
                    <span className="animate-pulse font-normal text-slate-500" />
                  ),
                }}
              />
            </MediumText>
          </span>
        </span>
        <span className={callback(4, "ms-8")}>
          <Trans id="lPYh4j" />
        </span>
        <span className={callback(5, "ms-8")}>...</span>
        <span className={callback(6, "ms-8 flex items-center gap-1")}>
          <IconBadge>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </IconBadge>
          <MediumText>
            <Trans
              id="gCotps"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </MediumText>
        </span>
        <span className={callback(7, "ms-8 flex items-center gap-1")}>
          <IconBadge>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </IconBadge>
          <MediumText>
            <Trans
              id="6oy2tQ"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </MediumText>
        </span>
        <span className={callback(8, "ms-8 flex items-center gap-1")}>
          <IconBadge>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </IconBadge>
          <MediumText>
            <Trans
              id="K3cvT9"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </MediumText>
        </span>
      </span>
    </div>
  );
};
