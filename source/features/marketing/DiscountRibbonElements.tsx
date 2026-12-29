import { Box } from "../../shared/ui/Box.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function RibbonTopCorner(props: TextProps) {
  return (
    <Text
      box="1.5"
      position="absolute"
      layer="10"
      insetTo="top"
      className="-start-1.5 bg-[#d8352e]"
      {...props}
    />
  );
}

export function RibbonFold(props: ComponentProps<"span">) {
  return (
    <span
      className="absolute -start-2 top-0 z-10 h-1.5 w-2 rounded-t-[8px] bg-[#8c1212]"
      {...props}
    />
  );
}

export function DiscountRibbonFrame(props: StackProps) {
  return (
    <Box
      textAlign="center"
      pb="4"
      pt="2.5"
      px="1"
      tone="white"
      className="rounded-se-[8px] bg-[linear-gradient(105deg,#e8433c_0%,#f2564d_32%,#d8352e_68%,#b81d17_100%)] lg:pb-5"
      {...props}
    />
  );
}

export function PercentBox(props: ComponentProps<"div">) {
  return (
    <div
      className="-scale-x-100 sm:scale-x-100 text-xs font-extrabold uppercase leading-none lg:text-[16.5px]"
      {...props}
    />
  );
}

export function OffCard(props: StackProps) {
  return (
    <Box
      textSize="fine"
      weight="medium"
      leading="none"
      className="-scale-x-100 sm:scale-x-100 lg:text-[13px]"
      {...props}
    />
  );
}
