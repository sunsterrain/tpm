import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

export function UserPromptBubble(props: TextProps) {
  return (
    <InlineRow
      gap="2"
      padding="3"
      fill="accent"
      transition="all"
      className="h-fit rounded-2xl"
      {...props}
    />
  );
}

export function DemoUserAvatar(props: TextProps) {
  return <Text box="7" overflowHidden rounded="full" noShrink block {...props} />;
}

export function PromptSkeletonLine(props: TextProps) {
  return <Text rounded="xl" transition="all" pulse className="h-2 bg-white/80" {...props} />;
}

export function PromptSkeletonLineShort(props: TextProps) {
  return <Text rounded="xl" transition="all" pulse className="h-2 bg-white/90" {...props} />;
}

export function AssistantNameRow(props: TextProps) {
  return (
    <InlineRow gap="1" tone="slateStrong" align="start" scale="sm" weight="semibold" {...props} />
  );
}

export function AssistantLogo(props: TextProps) {
  return (
    <Text
      padding="0.5"
      box="7"
      fill="white"
      rounded="full"
      extraClassName="overflow-hidden"
      noShrink
      block
      {...props}
    />
  );
}

export function ReplySkeletonLineFaint(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkFaint" className="h-2" {...props} />;
}

export function ReplySkeletonLine(props: TextProps) {
  return <Text skeleton rounded="full" fill="inkSoft" className="h-2" {...props} />;
}
