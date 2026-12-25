import { Button } from "../../shared/ui/Button.jsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { IconButton } from "../../shared/ui/IconButton.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";

export function DynamicContextResultsExpandButtonFrame(props) {
  return (
    <Button
      layout="rowStart"
      gap="2"
      scale="sm"
      tone="captionGray"
      underlineOnHover
      {...props}
    />
  );
}

export function UnnamedContextSection(props) {
  return <Stack ms="1" padding="2" textSize="xs" space="1" {...props} />;
}

export function ContextSuccessIcon(props) {
  return (
    <CheckIcon
      className="text-green-600 dark:text-green-500 h-5 w-5 shrink-0"
      {...props}
    />
  );
}

export function ContextSourceTag(props) {
  return (
    <Text
      fill="slateGlass"
      tone="captionSlate"
      scale="xs"
      weight="semibold"
      rounded="md"
      px="1.5"
      py="0.5"
      cursor="default"
      className="dark:text-white/70 capitalize"
      {...props}
    />
  );
}

export function DynamicContextResultDetailsButton(props) {
  return (
    <IconButton
      rounded="lg"
      layout="rowCenter"
      gap="2"
      padding="icon"
      outlineColor="slateMid"
      underlineOnHover
      className="dark:focus-visible:outline-slate-400 -ms-1"
      {...props}
    />
  );
}
