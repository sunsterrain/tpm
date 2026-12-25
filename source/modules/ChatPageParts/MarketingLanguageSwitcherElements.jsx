import { Anchor } from "../components/ui/Anchor.jsx";
import { CheckCircleFilledIcon } from "../icons/CheckCircleFilledIcon.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";

export function MarketingLanguageSwitcherButton(props) {
  return (
    <PopoverTrigger
      layout="row"
      padding="slim"
      rounded="md"
      gap="1.5"
      transition="colors"
      scale="sm"
      focusOutline="none"
      outlineWidth="2"
      {...props}
    />
  );
}

export function MarketingLanguageSwitcherPanel(props) {
  return (
    <PopoverCard
      rounded="xl"
      padding="2"
      placement="floating"
      layer="70"
      textSize="sm"
      quiet
      shadow="lg"
      {...props}
    />
  );
}

export function MarketingLanguageSwitcherLink(props) {
  return (
    <Anchor
      layout="row"
      tone="slateStrong"
      scale="sm"
      gap="2"
      rounded="lg"
      px="2"
      py="2"
      fullWidth
      className="hover:bg-slate-900/20 active:bg-slate-900/25 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
      {...props}
    />
  );
}

export function SwitcherFlagFrame(props) {
  return (
    <InlineRow
      noShrink
      position="relative"
      box="5"
      justify="center"
      {...props}
    />
  );
}

export function SwitcherSelectedCheck(props) {
  return (
    <CheckCircleFilledIcon
      className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600"
      {...props}
    />
  );
}
