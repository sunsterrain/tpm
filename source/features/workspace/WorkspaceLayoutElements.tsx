import { Box } from "../../shared/ui/Box.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function ServerLicenseWarningBar(props: StackProps) {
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

export function WellDoneCard(props: StackProps) {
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

export function WorkspaceLoadingLogo(props: ComponentProps<"img">) {
  return (
    <img className="absolute inset-0 m-auto aspect-square h-28 w-auto object-contain" {...props} />
  );
}

export function WellDoneHeading(props: ComponentProps<typeof Heading>) {
  return <Heading level={4} scale="lg" weight="semibold" tone="slateStrong" {...props} />;
}

export function ContinueWorkspaceSetupGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid columns={1} gap={2} mt="5" align="center" justify="center" {...props} />;
}

export function ChangelogSection(props: StackProps) {
  return <Stack textSize="2xl" weight="semibold" mb="2" textAlign="center" {...props} />;
}
