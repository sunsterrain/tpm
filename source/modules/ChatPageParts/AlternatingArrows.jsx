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
      setText((previousText) => ("left" === previousText ? "right" : "left"));
    }, 1500);
    return () => clearInterval(setIntervalResult);
  }, []);
  return (
    <Stack
      layout="row"
      align="center"
      justify="center"
      fullWidth
      className="h-full p-6"
    >
      <span className="flex flex-col gap-2 w-full">
        <span
          className={joinClassNames(
            "left" === text ? "w-2/3" : "w-1/2",
            "p-3 flex items-center gap-2 bg-blue-600 h-fit rounded-2xl transition-all",
          )}
        >
          <Text
            as="span"
            noShrink
            block
            rounded="full"
            className="overflow-hidden w-7 h-7"
          >
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/testimonials/tonydinh.png"
            />
          </Text>
          <span className="flex flex-col gap-1 w-full">
            <span
              className={joinClassNames(
                "left" === text ? "w-2/3" : "w-full",
                "animate-pulse h-2 bg-white/80 rounded-xl transition-all",
              )}
            />
            <span
              className={joinClassNames(
                "left" === text ? "w-full" : "w-1/2",
                "animate-pulse h-2 bg-white/90 rounded-xl transition-all",
              )}
            />
          </span>
        </span>
        <Text
          as="span"
          scale="sm"
          weight="semibold"
          layout="row"
          gap="1"
          className="text-slate-900 text-start"
        >
          <span
            className={joinClassNames(
              "left" === text ? "bg-slate-900/20 animate-pulse" : "bg-white",
              "p-1 transition-all rounded-full",
            )}
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </span>
          <span>
            {"left" === text ? 1 : 2}
            {" / 2"}
          </span>
          <span
            className={joinClassNames(
              "right" === text ? "bg-slate-900/20 animate-pulse" : "bg-white",
              "p-1 transition-all rounded-full",
            )}
          >
            <ChevronRightIcon className="w-4 h-4" />
          </span>
        </Text>
        <span className="mt-2 p-3 w-full flex items-start gap-2 flex-1 flex-grow h-full bg-slate-900/5 rounded-xl">
          <span className="p-0.5 bg-white w-7 h-7 rounded-full overflow-hidden shrink-0 block">
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/mistralai.png"
              alt="Mistral"
            />
          </span>
          <span className="w-full text-start flex gap-2 flex-col">
            <span
              className={joinClassNames(
                "left" === text ? "w-2/3" : "w-full",
                "h-2 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500",
              )}
            />
            <span
              className={joinClassNames(
                "left" === text ? "w-full" : "w-1/2",
                "h-2 bg-slate-900/10 rounded-full animate-pulse transition-all duration-500",
              )}
            />
            <span
              className={joinClassNames(
                "left" === text ? "w-3/4" : "w-full",
                "h-2 bg-slate-900/5 rounded-full animate-pulse transition-all duration-500",
              )}
            />{" "}
          </span>
        </span>
      </span>
    </Stack>
  );
};
