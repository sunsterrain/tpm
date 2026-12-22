import { ChevronRightIcon } from "../icons/ChevronRightIcon.jsx";
import { ChevronLeftIcon } from "../icons/ChevronLeftIcon.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export const AlternatingArrows = () => {
  let [text, setText] = React.useState("left");
  React.useEffect(() => {
    let setIntervalResult = setInterval(() => {
      setText((previousText) => (previousText === "left" ? "right" : "left"));
    }, 1500);
    return () => clearInterval(setIntervalResult);
  }, []);
  return (
    <Stack
      fullWidth
      fullHeight
      padding="6"
      layout="row"
      align="center"
      justify="center"
    >
      <Text flex className="flex-col" gap="2" fullWidth>
        <Text
          layout="row"
          gap="2"
          padding="3"
          className={joinClassNames(
            "bg-blue-600 h-fit rounded-2xl transition-all",
            text === "left" ? "w-2/3" : "w-1/2",
          )}
        >
          <Text
            className="overflow-hidden w-7 h-7"
            rounded="full"
            noShrink
            block
          >
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/testimonials/tonydinh.png"
            />
          </Text>
          <Text flex className="flex-col" gap="1" fullWidth>
            <span
              className={joinClassNames(
                text === "left" ? "w-2/3" : "w-full",
                "animate-pulse h-2 bg-white/80 rounded-xl transition-all",
              )}
            />
            <span
              className={joinClassNames(
                text === "left" ? "w-full" : "w-1/2",
                "animate-pulse h-2 bg-white/90 rounded-xl transition-all",
              )}
            />
          </Text>
        </Text>
        <Text
          layout="row"
          gap="1"
          className="text-slate-900 text-start"
          scale="sm"
          weight="semibold"
        >
          <Text
            rounded="full"
            padding="1"
            className={joinClassNames(
              "transition-all",
              text === "left" ? "bg-slate-900/20 animate-pulse" : "bg-white",
            )}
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
            className={joinClassNames(
              "transition-all",
              text === "right" ? "bg-slate-900/20 animate-pulse" : "bg-white",
            )}
          >
            <ChevronRightIcon className="w-4 h-4" />
          </Text>
        </Text>
        <Text
          mt="2"
          padding="3"
          fullWidth
          flex
          className="items-start"
          gap="2"
          grow
          extraClassName="flex-grow h-full bg-slate-900/5 rounded-xl"
        >
          <Text
            padding="0.5"
            className="bg-white w-7 h-7"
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
          <Text fullWidth layout="start" flex gap="2" className="flex-col">
            <span
              className={joinClassNames(
                text === "left" ? "w-2/3" : "w-full",
                "h-2 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500",
              )}
            />
            <span
              className={joinClassNames(
                text === "left" ? "w-full" : "w-1/2",
                "h-2 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500",
              )}
            />
            <span
              className={joinClassNames(
                text === "left" ? "w-3/4" : "w-full",
                "h-2 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500",
              )}
            />{" "}
          </Text>
        </Text>
      </Text>
    </Stack>
  );
};
