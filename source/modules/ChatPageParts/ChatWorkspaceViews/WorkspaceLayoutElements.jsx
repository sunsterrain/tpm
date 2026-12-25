import { Box } from "../../components/ui/Box.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Stack } from "../../components/ui/Stack.jsx";

export function ActionRequiredThisServerLicenCard(props) {
  return (
    <Box
      fullWidth
      position="sticky"
      padding="2"
      textSize="sm"
      textAlign="center"
      weight="semibold"
      tone="white"
      fill="dot"
      layer="50"
      insetTo="top"
      {...props}
    />
  );
}

export function WellDoneCard(props) {
  return (
    <Box
      position="fixed"
      rounded="3xl"
      overflow="hidden"
      antialiased
      fill="white"
      shadow="2xl"
      ms="8"
      className="bottom-8 end-8 z-[200] w-80 max-w-[calc(100vw-4rem)]"
      {...props}
    />
  );
}

export function WorkspaceLoadingLogo(props) {
  return (
    <img
      className="absolute inset-0 m-auto aspect-square h-28 w-auto object-contain"
      {...props}
    />
  );
}

export function WellDoneHeading(props) {
  return (
    <Heading
      level={4}
      scale="lg"
      weight="semibold"
      tone="slateStrong"
      {...props}
    />
  );
}

export function ContinueWorkspaceSetupGrid(props) {
  return (
    <ResponsiveGrid
      columns={1}
      gap={2}
      mt="5"
      align="center"
      justify="center"
      {...props}
    />
  );
}

export function ChangelogSection(props) {
  return (
    <Stack
      textSize="2xl"
      weight="semibold"
      mb="2"
      textAlign="center"
      {...props}
    />
  );
}
