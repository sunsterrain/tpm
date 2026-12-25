import { PopoverCard } from "../components/ui/PopoverCard.jsx";
import { PopoverTrigger } from "../components/ui/PopoverTrigger.jsx";
import { Text } from "../components/ui/Text.jsx";

export function WorkspaceChangelogButton(props) {
  return (
    <PopoverTrigger
      layout="rowCenter"
      box="9"
      rounded="tenPx"
      transition="colors"
      cursor="default"
      noShrink
      position="relative"
      noOutline
      {...props}
    />
  );
}

export function ChangelogDotFrame(props) {
  return (
    <Text
      box="2"
      flex
      position="absolute"
      className="bottom-1.5 end-1.5"
      {...props}
    />
  );
}

export function ChangelogDot(props) {
  return (
    <Text
      position="relative"
      layout="inlineFlex"
      box="2"
      rounded="full"
      extraClassName="bg-blue-500"
      {...props}
    />
  );
}

export function WorkspaceChangelogPanel(props) {
  return (
    <PopoverCard
      surface="popup"
      layout="column"
      rounded="2xl"
      layer="70"
      {...props}
    />
  );
}
