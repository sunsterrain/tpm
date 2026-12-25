import { Box } from "../../components/ui/Box.jsx";
import { Text } from "../../components/ui/Text.jsx";

export function RibbonTopCorner(props) {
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

export function RibbonFold(props) {
  return (
    <span
      className="absolute -start-2 top-0 z-10 h-1.5 w-2 rounded-t-[8px] bg-[#8c1212]"
      {...props}
    />
  );
}

export function DiscountRibbonFrame(props) {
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

export function PercentBox(props) {
  return (
    <div
      className="-scale-x-100 sm:scale-x-100 text-xs font-extrabold uppercase leading-none lg:text-[16.5px]"
      {...props}
    />
  );
}

export function OffCard(props) {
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
