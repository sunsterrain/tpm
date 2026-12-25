import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
export const AlternatingArrows = () => {
  const [text, setText] = useState("left");
  useEffect(() => {
    const setIntervalResult = setInterval(() => {
      setText((previousText) => (previousText === "left" ? "right" : "left"));
    }, 1500);
    return () => clearInterval(setIntervalResult);
  }, []);
  return (
    <CenteredRow fullWidth fullHeight padding="6">
      <Text flex column gap="2" fullWidth>
        <InlineRow
          gap="2"
          padding="3"
          fill="accent"
          transition="all"
          w={text === "left" ? "2/3" : "1/2"}
          className="h-fit rounded-2xl"
        >
          <Text box="7" overflowHidden rounded="full" noShrink block>
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/testimonials/tonydinh.png"
            />
          </Text>
          <Text flex column gap="1" fullWidth>
            <Text
              rounded="xl"
              transition="all"
              pulse
              w={text === "left" ? "2/3" : undefined}
              fullWidth={!(text === "left")}
              className="h-2 bg-white/80"
            />
            <Text
              rounded="xl"
              transition="all"
              pulse
              fullWidth={text === "left"}
              w={text === "left" ? undefined : "1/2"}
              className="h-2 bg-white/90"
            />
          </Text>
        </InlineRow>
        <InlineRow
          gap="1"
          tone="slateStrong"
          align="start"
          scale="sm"
          weight="semibold"
        >
          <Text
            rounded="full"
            padding="1"
            transition="all"
            fill={text === "left" ? "inkMid" : "white"}
            pulse={text === "left"}
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </Text>
          <span>
            {text === "left" ? 1 : 2}
            {" / 2"}
          </span>
          <Text
            rounded="full"
            padding="1"
            transition="all"
            fill={text === "right" ? "inkMid" : "white"}
            pulse={text === "right"}
          >
            <ChevronRightIcon className="w-4 h-4" />
          </Text>
        </InlineRow>
        <Text
          mt="2"
          padding="3"
          fullWidth
          flex
          alignItems="start"
          gap="2"
          grow
          extraClassName="flex-grow h-full bg-slate-900/5 rounded-xl"
        >
          <Text
            padding="0.5"
            box="7"
            fill="white"
            rounded="full"
            extraClassName="overflow-hidden"
            noShrink
            block
          >
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/mistralai.png"
              alt="Mistral"
            />
          </Text>
          <Text fullWidth layout="start" flex gap="2" column>
            <Text
              skeleton
              rounded="full"
              fill="inkFaint"
              w={text === "left" ? "2/3" : undefined}
              fullWidth={!(text === "left")}
              className="h-2"
            />
            <Text
              skeleton
              rounded="full"
              fill="inkSoft"
              fullWidth={text === "left"}
              w={text === "left" ? undefined : "1/2"}
              className="h-2"
            />
            <Text
              skeleton
              rounded="full"
              fill="inkFaint"
              className={joinClassNames(
                "h-2",
                text === "left" ? "w-3/4" : "w-full",
              )}
            />{" "}
          </Text>
        </Text>
      </Text>
    </CenteredRow>
  );
};
