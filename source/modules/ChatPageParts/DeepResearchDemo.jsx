import * as React from "react";
import "../ChatPage.jsx";
import { SpriteImage } from "../i18n/SiteLocaleHook.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { Column } from "../components/ui/Column.jsx";
import { RoundAvatar } from "../components/common/RoundAvatar.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { PulsingHint } from "../components/common/PulsingHint.jsx";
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
    <Column
      cursor="default"
      fullWidth
      fullHeight
      padding="6"
      gap="3"
      justify="center"
    >
      <span
        className={callback(
          1,
          "flex items-center gap-2 text-sm text-slate-600",
        )}
      >
        <RoundAvatar>
          <SpriteImage
            src="/assets/ai-characters/casey.webp"
            className="block w-full h-full"
          />
        </RoundAvatar>
        <Text
          layout="start"
          flex
          className="leading-none"
          weight="medium"
          px="2.5"
          py="1.5"
          extraClassName="bg-blue-600 text-white"
          rounded="full"
          scale="xs"
        >
          <Trans id="nAjhKM" />
        </Text>
      </span>
      <span className={callback(2, "flex items-center gap-1")}>
        <span className="w-6 h-6 block">
          <img
            loading="lazy"
            decoding="async"
            src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
          />
        </span>
        <Text scale="xs" weight="medium" className="text-slate-600">
          <Trans id="KwCGoz" />
        </Text>
      </span>
      <Text
        layout="start"
        scale="xs"
        flex
        className="flex-col"
        gap="2"
        extraClassName="text-slate-600"
      >
        <span className={callback(3, "flex items-center gap-2")}>
          <span className="w-6 h-6 block">
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/openrouterai.png"
            />
          </span>
          <InlineRow gap="1">
            <Text
              className="w-5 h-5"
              block
              extraClassName="bg-slate-900/10"
              padding="0.5"
              rounded="md"
            >
              <img
                loading="lazy"
                decoding="async"
                src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
              />
            </Text>
            <Text weight="medium">
              <Trans
                id="K3cvT9"
                components={{
                  0: <PulsingHint />,
                }}
              />
            </Text>
          </InlineRow>
        </span>
        <span className={callback(4, "ms-8")}>
          <Trans id="lPYh4j" />
        </span>
        <span className={callback(5, "ms-8")}>...</span>
        <span className={callback(6, "ms-8 flex items-center gap-1")}>
          <Text
            className="w-5 h-5"
            block
            extraClassName="bg-slate-900/10"
            padding="0.5"
            rounded="md"
          >
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </Text>
          <Text weight="medium">
            <Trans
              id="gCotps"
              components={{
                0: <PulsingHint />,
              }}
            />
          </Text>
        </span>
        <span className={callback(7, "ms-8 flex items-center gap-1")}>
          <Text
            className="w-5 h-5"
            block
            extraClassName="bg-slate-900/10"
            padding="0.5"
            rounded="md"
          >
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </Text>
          <Text weight="medium">
            <Trans
              id="6oy2tQ"
              components={{
                0: <PulsingHint />,
              }}
            />
          </Text>
        </span>
        <span className={callback(8, "ms-8 flex items-center gap-1")}>
          <Text
            className="w-5 h-5"
            block
            extraClassName="bg-slate-900/10"
            padding="0.5"
            rounded="md"
          >
            <img
              loading="lazy"
              decoding="async"
              src="https://raw.githubusercontent.com/TypingMind/plugin-deep-research/refs/heads/main/icon.png"
            />
          </Text>
          <Text weight="medium">
            <Trans
              id="K3cvT9"
              components={{
                0: <PulsingHint />,
              }}
            />
          </Text>
        </span>
      </Text>
    </Column>
  );
};
