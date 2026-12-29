import { type ComponentProps, useEffect, useState } from "react";
import { ChevronRightIcon } from "../../shared/icons/ChevronRightIcon.tsx";
import { ChevronLeftIcon } from "../../shared/icons/ChevronLeftIcon.tsx";

import { DemoMessageBubble } from "./ui/DemoMessageBubble.tsx";
import { DemoTextColumn } from "../../shared/ui/text/DemoTextColumn.tsx";

function AssistantLogo(props: ComponentProps<"span">) {
  return (
    <span
      className="p-0.5 h-7 w-7 bg-white rounded-full overflow-hidden shrink-0 block"
      {...props}
    />
  );
}

export const AlternatingArrows = () => {
  const [side, setSide] = useState("left");
  useEffect(() => {
    const intervalID = setInterval(() => {
      setSide((previousText) => (previousText === "left" ? "right" : "left"));
    }, 1500);
    return () => clearInterval(intervalID);
  }, []);
  return (
    <div className="flex items-center justify-center w-full h-full p-6">
      <DemoTextColumn>
        <span
          className={`flex items-center gap-2 p-3 bg-blue-600 transition-all h-fit rounded-2xl ${side === "left" ? "w-2/3" : "w-1/2"}`}
        >
          <span className="h-7 w-7 overflow-hidden rounded-full shrink-0 block">
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/testimonials/tonydinh.png"
            />
          </span>
          <span className="flex flex-col gap-1 w-full">
            <span
              className={`rounded-xl transition-all animate-pulse h-2 bg-white/80 ${side === "left" ? "w-2/3" : ""} ${!(side === "left") ? "w-full" : ""}`}
            />
            <span
              className={`rounded-xl transition-all animate-pulse h-2 bg-white/90 ${side === "left" ? "w-full" : ""} ${side === "left" ? "" : "w-1/2"}`}
            />
          </span>
        </span>
        <span className="flex items-center gap-1 text-slate-900 text-start text-sm font-semibold">
          <span
            className={`rounded-full p-1 transition-all ${side === "left" ? "bg-slate-900/20" : "bg-white"} ${side === "left" ? "animate-pulse" : ""}`}
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </span>
          <span>
            {side === "left" ? 1 : 2}
            {" / 2"}
          </span>
          <span
            className={`rounded-full p-1 transition-all ${side === "right" ? "bg-slate-900/20" : "bg-white"} ${side === "right" ? "animate-pulse" : ""}`}
          >
            <ChevronRightIcon className="w-4 h-4" />
          </span>
        </span>
        <DemoMessageBubble className="mt-2">
          <AssistantLogo>
            <img
              loading="lazy"
              decoding="async"
              src="https://custom.typingmind.com/assets/models/mistralai.png"
              alt="Mistral"
            />
          </AssistantLogo>
          <DemoTextColumn className="text-start">
            <span
              className={`animate-pulse duration-500 transition-all rounded-full bg-slate-900/5 h-2 ${side === "left" ? "w-2/3" : ""} ${!(side === "left") ? "w-full" : ""}`}
            />
            <span
              className={`animate-pulse duration-500 transition-all rounded-full bg-slate-900/10 h-2 ${side === "left" ? "w-full" : ""} ${side === "left" ? "" : "w-1/2"}`}
            />
            <span
              className={`animate-pulse duration-500 transition-all rounded-full bg-slate-900/5 h-2 ${side === "left" ? "w-3/4" : ""} ${!(side === "left") ? "w-full" : ""}`}
            />{" "}
          </DemoTextColumn>
        </DemoMessageBubble>
      </DemoTextColumn>
    </div>
  );
};
