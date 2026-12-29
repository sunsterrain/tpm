import { Anchor } from "../../shared/ui/Anchor.tsx";
import { CheckCircleFilledIcon } from "../../shared/icons/CheckCircleFilledIcon.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { PopoverCard } from "../../shared/ui/PopoverCard.tsx";
import { PopoverTrigger } from "../../shared/ui/PopoverTrigger.tsx";
import type { PopoverCardProps } from "../../shared/ui/PopoverCard.tsx";
import type { PopoverTriggerProps } from "../../shared/ui/PopoverTrigger.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { ComponentProps } from "react";

export function MarketingLanguageSwitcherButton(props: PopoverTriggerProps) {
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

export function MarketingLanguageSwitcherPanel(props: PopoverCardProps) {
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

export function MarketingLanguageSwitcherLink(props: TextProps) {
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

export function SwitcherFlagFrame(props: TextProps) {
  return <InlineRow noShrink position="relative" box="5" justify="center" {...props} />;
}

export function SwitcherSelectedCheck(props: ComponentProps<typeof CheckCircleFilledIcon>) {
  return (
    <CheckCircleFilledIcon
      className="absolute -bottom-1 -end-1 h-3.5 w-3.5 rounded-full bg-white text-blue-600"
      {...props}
    />
  );
}
