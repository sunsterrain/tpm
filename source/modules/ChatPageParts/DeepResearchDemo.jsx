import * as React from "react";
import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { IconBadge } from "../components/common/IconBadge.jsx";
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
    <Stack
      layout="column"
      justify="center"
      gap="3"
      fullWidth
      className="cursor-default h-full p-6"
    >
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
        <Text as="span" scale="xs" weight="medium" className="text-slate-600">
          <Trans id="KwCGoz" />
        </Text>
      </span>
      <Text
        as="span"
        scale="xs"
        layout="start"
        gap="2"
        className="flex flex-col text-slate-600"
      >
        <span className={callback(3, "flex items-center gap-2")}>
          <span className="w-6 h-6 block">
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/openrouterai.png"
            />
          </span>
          <Text as="span" layout="row" gap="1">
            <IconBadge>
              <img
                loading="lazy"
                decoding="async"
                src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
              />
            </IconBadge>
            <Text as="span" weight="medium">
              <Trans
                id="K3cvT9"
                components={{
                  0: (
                    <span className="animate-pulse font-normal text-slate-500" />
                  ),
                }}
              />
            </Text>
          </Text>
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
          <Text as="span" weight="medium">
            <Trans
              id="gCotps"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </Text>
        </span>
        <span className={callback(7, "ms-8 flex items-center gap-1")}>
          <IconBadge>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </IconBadge>
          <Text as="span" weight="medium">
            <Trans
              id="6oy2tQ"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </Text>
        </span>
        <span className={callback(8, "ms-8 flex items-center gap-1")}>
          <IconBadge>
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </IconBadge>
          <Text as="span" weight="medium">
            <Trans
              id="K3cvT9"
              components={{
                0: (
                  <span className="animate-pulse font-normal text-slate-500" />
                ),
              }}
            />
          </Text>
        </span>
      </Text>
    </Stack>
  );
};
