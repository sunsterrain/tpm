import { Box } from "../components/ui/Box.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Stack } from "../components/ui/Stack.jsx";

export function YourAiAgentsColumn(props) {
  return <Column align="center" justify="center" gapY="4" pt="8" {...props} />;
}

export function YourAiAgentsSection(props) {
  return (
    <Stack
      layout="row"
      align="center"
      textSize="base"
      weight="semibold"
      nowrap
      className="md:text-lg leading-7 font-inter"
      {...props}
    />
  );
}

export function AgentsPinnedCancelButton(props) {
  return (
    <Button
      variant="menu"
      rounded="lg"
      weight="semibold"
      layout="row"
      scale="sm"
      outlineOffset
      h="9"
      outlineColor="slateMid"
      leading="5"
      className="px-3.5 dark:outline-slate-400"
      {...props}
    />
  );
}

export function AgentsPinnedSaveButton(props) {
  return (
    <Button
      variant="blue"
      layout="row"
      rounded="lg"
      weight="semibold"
      scale="sm"
      outlineOffset
      h="9"
      leading="5"
      className="px-3.5"
      {...props}
    />
  );
}

export function SingleCharacterContainer(props) {
  return (
    <Stack
      layout="inline"
      fullWidth
      position="relative"
      rounded="lg"
      fullHeight
      group
      {...props}
    />
  );
}

export function AgentsPinnedUnpinButton(props) {
  return (
    <Button
      layout="rowCenter"
      tone="strong"
      hoverFill="glass"
      rounded="full"
      padding="square2"
      position="absolute"
      className="top-1 end-1 active:bg-slate-900/25 dark:active:bg-white/25"
      {...props}
    />
  );
}

export function PinnedCharacterList(props) {
  return (
    <Box
      align="start"
      justify="start"
      gap="1"
      className="flex-col"
      {...props}
    />
  );
}

export function CharacterTitle(props) {
  return (
    <Box
      tone="strong"
      textSize="base"
      weight="semibold"
      lineClamp="1"
      {...props}
    />
  );
}
