import { Box } from "./components/ui/Box.jsx";
import { Button } from "./components/ui/Button.jsx";
import { PillButton } from "./components/ui/PillButton.jsx";
import { Preformatted } from "./components/ui/Preformatted.jsx";
import { Stack } from "./components/ui/Stack.jsx";

export function ResponseCodeBlockCopyButton(props) {
  return (
    <Button
      rounded="full"
      layout="row"
      gap="1"
      scale="xs"
      padding="tight"
      tone="grayStrong"
      className="dark:bg-gray-900 font-light font-sans select-none"
      {...props}
    />
  );
}

export function ResponseCodeBlockCodepenButton(props) {
  return (
    <PillButton
      variant="menu"
      layout="rowCenter"
      transition="all"
      className="mb-2 sm:mb-0 ring-1 ring-inset ring-slate-400 dark:ring-slate-600 font-sans"
      {...props}
    />
  );
}

export function RetryCard(props) {
  return (
    <Box
      position="relative"
      my="4"
      className="not-prose group/mermaid font-sans"
      {...props}
    />
  );
}

export function RetrySection(props) {
  return (
    <Stack
      edges="topEnd"
      layout="row"
      align="center"
      gap="1"
      position="absolute"
      padding="1"
      rounded="lg"
      layer="10"
      shadow="sm"
      transition="opacity"
      clickThrough
      opacity="none"
      className="bg-white/95 empty:hidden group-hover/mermaid:pointer-events-auto group-hover/mermaid:opacity-100 group-focus-within/mermaid:pointer-events-auto group-focus-within/mermaid:opacity-100 dark:bg-slate-800/95 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100"
      {...props}
    />
  );
}

export function DiagramErrorMessage(props) {
  return (
    <Stack
      px="3"
      pt="10"
      textSize="sm"
      className="text-amber-700 dark:text-amber-300"
      {...props}
    />
  );
}

export function DiagramSource(props) {
  return (
    <Preformatted
      tone="ink"
      scale="xs"
      rounded="lg"
      padding="4"
      fill="slateFaint"
      leading="relaxed"
      scroll="auto"
      wrapText="keep"
      maxHeight="96"
      flushMargin
      className="pt-12 dark:bg-slate-900/50"
      {...props}
    />
  );
}
